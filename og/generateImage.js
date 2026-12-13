import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

// Colors and fonts follow the Looseleaf theme in app/global.css.
const paper = "#f8f5ee";
const ink = "#2a2420";
const pencil = "#5a554e";
const bubblegum = "#f38bb8";
const grape = "#8f6fd6";

function Brand({ fontSize, offset }) {
  return (
    <span
      style={{
        fontWeight: 700,
        fontSize,
        color: bubblegum,
        textShadow: `${offset}px ${offset}px 0 ${grape}`,
      }}
    >
      AttackOnMorty
    </span>
  );
}

function Byline({ fontSize, avatarSize, avatar }) {
  return (
    <span style={{ display: "flex", alignItems: "center", fontSize, color: pencil }}>
      <img
        alt="Luke Mao"
        src={avatar}
        style={{
          height: avatarSize,
          width: avatarSize,
          borderRadius: "50%",
          marginRight: 20,
        }}
      />
      by Luke Mao
    </span>
  );
}

export async function generateHomeImage() {
  const avatar = await avatarDataUrl;
  return generateImage(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 60,
        width: "100%",
        height: "100%",
        backgroundColor: paper,
        color: ink,
      }}
    >
      <Brand fontSize={115} offset={5} />
      <Byline fontSize={50} avatarSize={110} avatar={avatar} />
    </div>,
  );
}

export async function generatePostImage({ title }) {
  const avatar = await avatarDataUrl;
  return generateImage(
    <div
      style={{
        padding: 60,
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        backgroundColor: paper,
        color: ink,
      }}
    >
      <div
        style={{
          display: "flex",
          width: "100%",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Brand fontSize={56} offset={3} />
        <Byline fontSize={34} avatarSize={72} avatar={avatar} />
      </div>
      <div
        style={{
          fontSize: 88,
          lineHeight: 1.2,
          display: "flex",
          alignItems: "center",
          flex: 1,
        }}
      >
        {title}
      </div>
    </div>,
  );
}

async function generateImage(jsx) {
  return new ImageResponse(jsx, {
    ...size,
    fonts: [
      {
        name: "Kevin Sans",
        data: await kevinSansRegular,
        style: "normal",
        weight: 400,
      },
      {
        name: "Kevin Sans",
        data: await kevinSansBold,
        style: "normal",
        weight: 700,
      },
    ],
  });
}

const kevinSansRegular = readFile(join(process.cwd(), "og/KevinSans-Regular.ttf"));
const kevinSansBold = readFile(join(process.cwd(), "og/KevinSans-Bold.ttf"));
const avatarDataUrl = readFile(join(process.cwd(), "public/avi.jpg")).then(
  (data) => `data:image/jpeg;base64,${data.toString("base64")}`,
);
