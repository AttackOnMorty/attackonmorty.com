"use client";

import { BarChart, LineChart } from "@/components/ui/chart";
import { Highlight } from "@/components/ui/highlight";
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// Per-second CPU of mds + mds_stores + mdworker_shared, 100% = one core.
// Run "indexed 1" vs run "privacy 1"; t = seconds since the agents started.
const timeline = [{"t":0,"indexed":21,"privacy":6},{"t":1,"indexed":280,"privacy":9},{"t":2,"indexed":160,"privacy":5},{"t":3,"indexed":184,"privacy":0},{"t":4,"indexed":345,"privacy":1},{"t":5,"indexed":25,"privacy":0},{"t":6,"indexed":8,"privacy":0},{"t":7,"indexed":15,"privacy":7},{"t":8,"indexed":13,"privacy":6},{"t":9,"indexed":5,"privacy":12},{"t":10,"indexed":16,"privacy":0},{"t":11,"indexed":0,"privacy":0},{"t":12,"indexed":3,"privacy":0},{"t":13,"indexed":9,"privacy":1},{"t":14,"indexed":3,"privacy":1},{"t":15,"indexed":23,"privacy":21},{"t":16,"indexed":9,"privacy":11},{"t":17,"indexed":113,"privacy":0},{"t":18,"indexed":228,"privacy":0},{"t":19,"indexed":141,"privacy":1},{"t":20,"indexed":13,"privacy":0},{"t":21,"indexed":38,"privacy":1},{"t":22,"indexed":25,"privacy":0},{"t":23,"indexed":30,"privacy":1},{"t":24,"indexed":14,"privacy":0},{"t":25,"indexed":5,"privacy":0},{"t":26,"indexed":3,"privacy":0},{"t":27,"indexed":13,"privacy":0},{"t":28,"indexed":5,"privacy":1},{"t":29,"indexed":4,"privacy":0},{"t":30,"indexed":55,"privacy":1},{"t":31,"indexed":181,"privacy":0},{"t":32,"indexed":516,"privacy":0},{"t":33,"indexed":591,"privacy":0},{"t":34,"indexed":524,"privacy":0},{"t":35,"indexed":583,"privacy":1},{"t":36,"indexed":520,"privacy":1},{"t":37,"indexed":0,"privacy":0},{"t":38,"indexed":534,"privacy":0},{"t":39,"indexed":513,"privacy":0},{"t":40,"indexed":437,"privacy":0},{"t":41,"indexed":187,"privacy":0},{"t":42,"indexed":222,"privacy":0},{"t":43,"indexed":212,"privacy":0},{"t":44,"indexed":213,"privacy":0},{"t":45,"indexed":139,"privacy":0},{"t":46,"indexed":140,"privacy":1},{"t":47,"indexed":186,"privacy":0},{"t":48,"indexed":210,"privacy":0},{"t":49,"indexed":0,"privacy":0},{"t":50,"indexed":0,"privacy":0},{"t":51,"indexed":1,"privacy":0},{"t":52,"indexed":0,"privacy":0},{"t":53,"indexed":0,"privacy":0},{"t":54,"indexed":0,"privacy":0},{"t":55,"indexed":0,"privacy":0},{"t":56,"indexed":0,"privacy":0},{"t":57,"indexed":0,"privacy":0},{"t":58,"indexed":0,"privacy":0},{"t":59,"indexed":0,"privacy":0},{"t":60,"indexed":0,"privacy":0},{"t":61,"indexed":0,"privacy":0},{"t":62,"indexed":0,"privacy":0},{"t":63,"indexed":0,"privacy":0},{"t":64,"indexed":0,"privacy":0},{"t":65,"indexed":1,"privacy":0},{"t":66,"indexed":0,"privacy":0},{"t":67,"indexed":0,"privacy":0},{"t":68,"indexed":0,"privacy":0},{"t":69,"indexed":0,"privacy":0},{"t":70,"indexed":0,"privacy":0},{"t":71,"indexed":0,"privacy":0},{"t":72,"indexed":0,"privacy":1},{"t":73,"indexed":0,"privacy":0},{"t":74,"indexed":1,"privacy":0},{"t":75,"indexed":0,"privacy":0},{"t":76,"indexed":0,"privacy":1},{"t":77,"indexed":2,"privacy":0},{"t":78,"indexed":4,"privacy":0},{"t":79,"indexed":1,"privacy":0},{"t":80,"indexed":0,"privacy":0},{"t":81,"indexed":0,"privacy":0},{"t":82,"indexed":0,"privacy":0},{"t":83,"indexed":0,"privacy":0},{"t":84,"indexed":0,"privacy":0},{"t":85,"indexed":0,"privacy":0},{"t":86,"indexed":0,"privacy":0},{"t":87,"indexed":1,"privacy":1},{"t":88,"indexed":0,"privacy":0},{"t":89,"indexed":0,"privacy":0},{"t":90,"indexed":0,"privacy":0},{"t":91,"indexed":2,"privacy":0},{"t":92,"indexed":0,"privacy":0},{"t":93,"indexed":0,"privacy":0},{"t":94,"indexed":0,"privacy":1},{"t":95,"indexed":0,"privacy":0},{"t":96,"indexed":0,"privacy":0},{"t":97,"indexed":0,"privacy":0},{"t":98,"indexed":0,"privacy":0},{"t":99,"indexed":0,"privacy":3},{"t":100,"indexed":0,"privacy":0},{"t":101,"indexed":0,"privacy":0},{"t":102,"indexed":0,"privacy":0},{"t":103,"indexed":0,"privacy":0},{"t":104,"indexed":0,"privacy":0},{"t":105,"indexed":0,"privacy":0},{"t":106,"indexed":0,"privacy":0},{"t":107,"indexed":0,"privacy":0},{"t":108,"indexed":0,"privacy":0},{"t":109,"indexed":0,"privacy":0},{"t":110,"indexed":0,"privacy":0},{"t":111,"indexed":0,"privacy":0},{"t":112,"indexed":0,"privacy":0},{"t":113,"indexed":0,"privacy":0},{"t":114,"indexed":0,"privacy":0},{"t":115,"indexed":0,"privacy":0},{"t":116,"indexed":0,"privacy":0},{"t":117,"indexed":0,"privacy":0},{"t":118,"indexed":0,"privacy":0},{"t":119,"indexed":2,"privacy":0},{"t":120,"indexed":0,"privacy":0},{"t":121,"indexed":0,"privacy":0},{"t":122,"indexed":0,"privacy":0},{"t":123,"indexed":0,"privacy":0},{"t":124,"indexed":0,"privacy":0},{"t":125,"indexed":0,"privacy":0},{"t":126,"indexed":0,"privacy":1},{"t":127,"indexed":0,"privacy":0},{"t":128,"indexed":0,"privacy":0},{"t":129,"indexed":0,"privacy":0},{"t":130,"indexed":0,"privacy":0},{"t":131,"indexed":0,"privacy":0},{"t":132,"indexed":0,"privacy":0},{"t":133,"indexed":0,"privacy":0},{"t":134,"indexed":0,"privacy":0},{"t":135,"indexed":0,"privacy":0},{"t":136,"indexed":1,"privacy":0},{"t":137,"indexed":0,"privacy":0},{"t":138,"indexed":0,"privacy":0},{"t":139,"indexed":0,"privacy":0},{"t":140,"indexed":0,"privacy":1},{"t":141,"indexed":0,"privacy":5},{"t":142,"indexed":0,"privacy":0},{"t":143,"indexed":0,"privacy":0},{"t":144,"indexed":0,"privacy":1},{"t":145,"indexed":0,"privacy":0},{"t":146,"indexed":0,"privacy":0},{"t":147,"indexed":0,"privacy":0},{"t":148,"indexed":0,"privacy":0},{"t":149,"indexed":0,"privacy":0},{"t":150,"indexed":0,"privacy":1},{"t":151,"indexed":0,"privacy":0},{"t":152,"indexed":0,"privacy":23},{"t":153,"indexed":28,"privacy":34},{"t":154,"indexed":0,"privacy":35},{"t":155,"indexed":14,"privacy":37},{"t":156,"indexed":38,"privacy":38},{"t":157,"indexed":39,"privacy":27},{"t":158,"indexed":37,"privacy":0},{"t":159,"indexed":38,"privacy":0},{"t":160,"indexed":22,"privacy":0},{"t":161,"indexed":1,"privacy":0},{"t":162,"indexed":0,"privacy":1},{"t":163,"indexed":0,"privacy":0},{"t":164,"indexed":0,"privacy":0},{"t":165,"indexed":0,"privacy":0},{"t":166,"indexed":0,"privacy":0},{"t":167,"indexed":0,"privacy":0},{"t":168,"indexed":0,"privacy":0},{"t":169,"indexed":0,"privacy":0},{"t":170,"indexed":0,"privacy":0},{"t":171,"indexed":0,"privacy":0},{"t":172,"indexed":0,"privacy":1},{"t":173,"indexed":0,"privacy":0},{"t":174,"indexed":0,"privacy":0},{"t":175,"indexed":0,"privacy":0},{"t":176,"indexed":0,"privacy":0},{"t":177,"indexed":0,"privacy":2},{"t":178,"indexed":1,"privacy":0},{"t":179,"indexed":0,"privacy":0},{"t":180,"indexed":0,"privacy":0},{"t":181,"indexed":0,"privacy":0},{"t":182,"indexed":0,"privacy":0},{"t":183,"indexed":0,"privacy":0},{"t":184,"indexed":0,"privacy":0},{"t":185,"indexed":0,"privacy":0},{"t":186,"indexed":0,"privacy":0},{"t":187,"indexed":0,"privacy":0},{"t":188,"indexed":0,"privacy":0},{"t":189,"indexed":0,"privacy":1},{"t":190,"indexed":0,"privacy":0},{"t":191,"indexed":0,"privacy":0},{"t":192,"indexed":0,"privacy":0},{"t":193,"indexed":1,"privacy":0},{"t":194,"indexed":0,"privacy":0},{"t":195,"indexed":0,"privacy":0},{"t":196,"indexed":0,"privacy":0},{"t":197,"indexed":0,"privacy":0},{"t":198,"indexed":0,"privacy":0},{"t":199,"indexed":0,"privacy":0},{"t":200,"indexed":0,"privacy":0},{"t":201,"indexed":1,"privacy":0},{"t":202,"indexed":0,"privacy":0},{"t":203,"indexed":0,"privacy":0},{"t":204,"indexed":0,"privacy":0},{"t":205,"indexed":0,"privacy":0},{"t":206,"indexed":0,"privacy":0},{"t":207,"indexed":0,"privacy":0},{"t":208,"indexed":0,"privacy":0},{"t":209,"indexed":0,"privacy":0},{"t":210,"indexed":0,"privacy":0}];

export function SpotlightTimeline() {
  return (
    <LineChart
      className="my-8 aspect-[4/3] sm:aspect-[16/9]"
      data={timeline}
      xKey="t"
      config={{
        indexed: { label: "Plain folder" },
        privacy: { label: "Search Privacy" },
      }}
      curve="linear"
      dots={false}
      yDomain={[0, 700]}
      xFormatter={(v) => `${v}s`}
      yFormatter={(v) => `${v}%`}
      valueFormatter={(v) => `${v}% CPU`}
      highlights={[
        { from: 0, to: 32, text: "writing files" },
        { from: 155, to: 161, text: "deleting" },
      ]}
      annotations={[{ at: "max", series: "indexed", text: "591% at 33s" }]}
      label="Spotlight CPU, one run each"
      description="Per-second CPU of mds, mds_stores and mdworker_shared. 100% is one core."
      xLabel="Seconds"
    />
  );
}

// Mean of 3 runs per setting. Agents and Spotlight are measured in the same runs.
const breakdown = [
  { setting: "Plain folder", agents: 289.5, spotlight: 87.3 },
  { setting: "Search Privacy", agents: 292.7, spotlight: 3.8 },
];

export function CpuBreakdown() {
  return (
    <BarChart
      className="my-8 aspect-[4/3] sm:aspect-[16/9]"
      data={breakdown}
      xKey="setting"
      stacked
      config={{
        agents: { label: "The tasks' own work" },
        spotlight: { label: "Spotlight" },
      }}
      valueFormatter={(v) => `${v} CPU-s`}
      yFormatter={(v) => `${v}`}
      label="CPU-seconds per run"
      description="Mean of 3 runs per setting. The tasks' own work is about the same in both; Spotlight's share depends on the folder."
    />
  );
}

// A word with a short definition that opens on click or tap.
export function Term({ word, code = false, children }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="cursor-help underline decoration-dotted decoration-2 underline-offset-4"
        >
          {code ? <code>{word}</code> : word}
        </button>
      </PopoverTrigger>
      <PopoverContent side="top" arrow>
        <PopoverHeader>
          <PopoverTitle>{word}</PopoverTitle>
          <PopoverDescription>{children}</PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  );
}

export const table = (props) => <Table {...props} containerClassName="ll-not-prose my-8" />;
export const thead = TableHeader;
export const tbody = TableBody;
export const tr = TableRow;
export const th = TableHead;
export const td = (props) => <TableCell {...props} className="whitespace-normal" />;
export { Highlight };
