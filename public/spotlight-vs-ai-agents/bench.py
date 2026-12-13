import subprocess, time, threading, os, json, sys, shutil, csv, resource
HOME=os.path.expanduser('~'); B=f'{HOME}/sl-bench'; SRC=f'{B}/src.noindex/vue-core'; OUT=f'{B}/results.noindex'
MD=('mds','mds_stores','mdworker_shared','mdworker','mdsync','mdbulkimport')
def cpu(t):
    # [[dd-]hh:]mm:ss.xx
    d=0
    if '-' in t: d,t=t.split('-'); d=int(d)
    p=[float(x) for x in t.split(':')]; s=0
    for x in p: s=s*60+x
    return d*86400+s
def snap():
    o=subprocess.run(['ps','-axo','pid=,time=,comm='],capture_output=True,text=True).stdout
    r={}
    for l in o.splitlines():
        pid,t,c=l.split(None,2); n=os.path.basename(c.strip())
        if n in MD: r[int(pid)]=(n,cpu(t))
    return r
class Sampler(threading.Thread):
    def __init__(s,name):
        super().__init__(daemon=True); s.name_=name; s.stop=False; s.rows=[]; s.events=[]
    def mark(s,e): s.events.append((time.time(),e))
    def run(s):
        s.t0=time.time(); s.base=snap(); s.seen=dict(s.base)
        while not s.stop:
            time.sleep(1); now=snap(); t=time.time()-s.t0
            for pid,(n,c) in now.items(): s.rows.append((round(t,2),pid,n,c)); s.seen[pid]=(n,c)
    def totals(s):
        tot={}
        for pid,(n,c) in s.seen.items():
            c0=s.base[pid][1] if pid in s.base else 0.0
            tot[n]=tot.get(n,0)+max(0,c-c0)
        return tot
def mds_busy(sec=20):
    a=snap(); time.sleep(sec); b=snap()
    return sum(b[p][1]-a.get(p,(0,0.0))[1] for p in b)/sec
def cooldown():
    for _ in range(20):
        u=mds_busy()
        print(f'  cooldown: md* = {u*100:.1f}% CPU',flush=True)
        if u<0.03: return
def sh(cmd,cwd=None):
    return subprocess.run(cmd,shell=True,cwd=cwd,capture_output=True,text=True)
GITLOCK=threading.Lock()
def agent(d,i,tag):
    w=f'{d}/agent-{i}'
    with GITLOCK: r=sh(f'git -C {SRC} worktree add -q -b {tag}-a{i} {w} HEAD')
    assert r.returncode==0,r.stderr
    r=sh('pnpm install --frozen-lockfile --offline',cwd=w); assert r.returncode==0,r.stderr[-500:]
    r=sh('pnpm build',cwd=w); assert r.returncode==0,r.stderr[-500:]
    r=sh('pnpm build',cwd=w); assert r.returncode==0,r.stderr[-500:]
def run(cond,rep,N=4,TAIL=120,TAIL2=60):
    tag=f'{cond}{rep}'
    d={'indexed':f'{B}/ws-{tag}','noindex':f'{B}/ws-{tag}.noindex','never':f'{B}/ws-{tag}','privacy':f'{HOME}/sl-privacy-test/ws-{tag}','hidden':f'{HOME}/.sl-hidden-test/ws-{tag}'}[cond]
    os.makedirs(d)
    if cond=='never': open(f'{d}/.metadata_never_index','w').close()
    cooldown()
    s=Sampler(tag); s.start(); time.sleep(10); s.mark('work_start'); t0=time.time()
    ru0=resource.getrusage(resource.RUSAGE_CHILDREN)
    th=[threading.Thread(target=agent,args=(d,i,tag)) for i in range(N)]
    [t.start() for t in th]; [t.join() for t in th]
    work=time.time()-t0; s.mark('work_end')
    ru1=resource.getrusage(resource.RUSAGE_CHILDREN)
    agents_cpu=round((ru1.ru_utime-ru0.ru_utime)+(ru1.ru_stime-ru0.ru_stime),1)
    time.sleep(TAIL)
    nfiles=int(sh(f"find {d} -type f | wc -l").stdout)
    idx=sh(f"mdfind 'kMDItemFSName == \"package.json\"' 2>/dev/null | grep -c '^{d}/'").stdout.strip()
    npj=int(sh(f"find {d} -name package.json | wc -l").stdout)
    s.mark('cleanup_start')
    for i in range(N): sh(f'git -C {SRC} worktree remove --force {d}/agent-{i}'); sh(f'git -C {SRC} branch -D {tag}-a{i}')
    shutil.rmtree(d,ignore_errors=True); s.mark('cleanup_end'); time.sleep(TAIL2)
    s.stop=True; s.join()
    res=dict(cond=cond,rep=rep,work_s=round(work,1),agents_cpu=agents_cpu,window_s=round(time.time()-s.t0,1),files=nfiles,indexed_items=int(idx or 0),package_json_on_disk=npj,
             cpu=s.totals(),events=[(round(t-s.t0,1),e) for t,e in s.events])
    res['md_total']=round(sum(res['cpu'].values()),1)
    print(json.dumps(res),flush=True)
    with open(f'{OUT}/samples-{tag}.csv','w') as f:
        w=csv.writer(f); w.writerow(['t','pid','name','cputime']); w.writerows(s.rows)
    with open(f'{OUT}/results.jsonl','a') as f: f.write(json.dumps(res)+'\n')
def baseline(sec=180):
    cooldown(); s=Sampler('idle'); s.start(); time.sleep(sec); s.stop=True; s.join()
    res=dict(cond='idle',rep=0,window_s=sec,cpu=s.totals()); res['md_total']=round(sum(res['cpu'].values()),1)
    print(json.dumps(res),flush=True)
    with open(f'{OUT}/samples-idle.csv','w') as f:
        w=csv.writer(f); w.writerow(['t','pid','name','cputime']); w.writerows(s.rows)
    with open(f'{OUT}/results.jsonl','a') as f: f.write(json.dumps(res)+'\n')
if __name__=='__main__':
    # Dot folder check: replace 'privacy' with 'hidden' below.
    order=[('indexed',1),('privacy',1),('privacy',2),('indexed',2),('indexed',3),('privacy',3)]
    if sys.argv[1:]==['smoke']:
        run('noindex',0,N=1,TAIL=5,TAIL2=5); sys.exit()
    baseline()
    for c,r in order: print('RUN',c,r,flush=True); run(c,r)
    print('DONE',flush=True)
