import type { ReactNode } from "react";

// Original editorial linework, local to this article. Labels live in HTML.
type Accent = "blue" | "red" | "ochre" | "green";

function Sketch({
  viewBox,
  className,
  children,
}: {
  viewBox: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

function Line({ d, accent }: { d: string; accent?: Accent }) {
  return (
    <path
      d={d}
      style={accent ? { stroke: "var(--color-quiet-link)" } : undefined}
      vectorEffect="non-scaling-stroke"
    />
  );
}

export function HeadsSketch({ className }: { className?: string }) {
  return (
    <Sketch viewBox="0 0 260 100" className={className}>
      <Line d="M12 85 Q15 66 34 63 L35 55 C22 47 24 25 36 22 C53 16 61 29 55 44 Q53 51 46 55 L47 63 Q62 65 67 83" />
      <Line d="M26 34 Q33 35 38 25 Q44 34 56 33 M34 63 L41 72 L47 63 M8 89 Q37 91 64 87" />
      <Line d="M77 83 Q77 65 96 61 L97 54 Q86 47 87 34 C83 19 101 12 112 20 Q126 27 119 43 Q118 51 109 55 L110 62 Q129 65 130 85" />
      <Line d="M87 36 Q88 22 101 25 Q112 31 120 27 M96 62 Q103 72 110 62 M81 89 L126 90" />
      <Line d="M144 86 Q145 67 162 64 L164 55 Q154 49 154 36 Q151 19 168 20 C187 18 189 42 178 53 L176 63 Q195 66 197 84" />
      <Line d="M154 38 Q158 37 159 29 Q173 33 183 27 M162 64 L168 72 L176 63 M148 91 Q173 88 194 90" />
      <Line d="M208 85 Q209 68 226 64 L228 56 C215 49 214 27 227 24 Q246 15 251 33 Q254 48 240 56 L239 65 Q254 68 257 86" />
      <Line d="M217 36 Q224 28 231 31 Q242 36 251 31 M227 64 Q232 73 240 65 M210 91 L253 89" />
    </Sketch>
  );
}

export function BrainSketch({ className }: { className?: string }) {
  return (
    <Sketch viewBox="0 0 240 160" className={className}>
      <path
        d="M116 25 C103 8 79 15 72 30 C51 22 34 37 35 55 C14 62 17 89 32 99 C26 119 47 137 66 131 C77 149 101 148 116 134 C127 147 151 146 162 131 C183 137 203 122 199 103 C220 94 222 69 205 57 C210 36 191 23 173 29 C162 10 136 12 124 25"
        className="fill-quiet-canvas-alt"
        vectorEffect="non-scaling-stroke"
      />
      <Line d="M120 29 C110 44 126 58 116 73 C109 85 123 99 118 114 Q115 125 120 134" />
      <Line d="M72 30 Q59 44 71 56 C79 65 96 56 97 44" accent="blue" />
      <Line d="M37 55 Q51 52 54 66 Q56 77 44 83 M67 131 Q63 114 81 110 Q97 108 98 93" />
      <Line d="M32 99 Q45 91 59 100 Q69 108 64 120" accent="red" />
      <Line d="M77 79 Q71 64 83 63 Q96 60 103 72 M47 82 Q63 77 69 88 M87 130 Q100 126 100 115" />
      <Line d="M173 29 Q181 43 171 53 Q161 60 149 49" accent="green" />
      <Line d="M205 57 Q189 51 185 66 Q182 77 196 83" />
      <Line d="M199 103 Q188 94 175 103 Q167 108 174 119" accent="ochre" />
      <Line d="M161 131 Q168 116 153 109 Q136 102 140 89 M159 76 Q171 65 160 60 Q147 56 139 70 M195 84 Q178 77 172 89 M141 129 Q131 123 138 113" />
      <Line d="M78 20 Q95 13 105 20 M185 130 Q196 123 198 114" />
    </Sketch>
  );
}

export function FrameSketch({
  accent = "blue",
  className,
}: {
  accent?: Accent;
  className?: string;
}) {
  return (
    <Sketch viewBox="0 0 200 140" className={className}>
      <Line d="M47 8 Q94 3 151 10 L157 132 Q103 126 43 135 L47 8" />
      <Line d="M49 24 Q99 18 153 25 M60 39 Q95 34 137 39 M61 49 Q99 44 138 49" accent={accent} />
      <Line d="M58 62 Q95 57 139 62 M59 73 Q101 67 140 74 M60 86 Q99 80 141 87" />
      <Line d="M61 98 Q94 93 141 99 M62 110 Q99 104 142 111 M63 122 Q103 116 144 123" accent={accent} />
      <Line d="M36 17 L42 17 M35 128 L41 128 M158 17 L164 17 M159 128 L165 128" />
    </Sketch>
  );
}

export function PapersSketch({
  kind = "prep",
  accent,
  className,
}: {
  kind?: "prep" | "build" | "review";
  accent?: Accent;
  className?: string;
}) {
  const mark = accent ?? (kind === "build" ? "ochre" : kind === "review" ? "green" : "blue");

  return (
    <Sketch viewBox="0 0 200 140" className={className}>
      {kind !== "build" && (
        <>
          <Line d="M28 105 L20 25 Q66 15 133 18 L143 28 M35 112 L30 32 Q80 23 151 30 L155 43" />
          <Line d="M49 25 L46 18 L155 10 L162 76" />
        </>
      )}
      <path
        d="M43 40 Q93 32 158 39 L164 123 Q103 118 48 129 L43 40"
        className="fill-quiet-canvas"
        vectorEffect="non-scaling-stroke"
      />
      <Line d="M57 54 Q94 48 139 51 M60 65 Q90 60 128 63 M62 111 Q98 104 140 107" />
      {kind === "prep" && (
        <>
          <Line
            d="M61 79 L78 77 L80 95 L63 97 L61 79"
            accent={mark === "blue" ? mark : undefined}
          />
          <Line d="M88 79 Q109 75 140 77 M89 90 L125 88 M24 117 Q33 119 41 117" />
          <Line
            d="M167 34 Q177 32 181 40 Q182 47 172 48 Q165 47 167 41"
            accent={mark === "red" ? mark : undefined}
          />
        </>
      )}
      {kind === "build" && (
        <>
          <Line d="M79 78 L69 87 L80 94 M100 77 L111 84 L102 95 M94 73 L86 99" />
          <Line d="M131 106 L156 50 L162 45 L166 52 L140 110 L130 118 L131 106 M132 106 L140 110 M130 118 L135 116" />
          <Line d="M151 59 L160 63" accent={mark} />
          <Line d="M32 126 Q29 113 32 102 M58 37 Q73 33 88 35" />
        </>
      )}
      {kind === "review" && (
        <>
          <Line d="M58 78 L63 83 L73 71 M83 78 Q111 73 143 76 M61 95 L66 100 L77 87 M87 94 L136 92" />
          <Line d="M133 52 Q144 41 151 51 Q157 62 144 66 M169 77 Q190 75 190 91 Q189 101 172 102 M180 87 L185 91 L195 79 M30 65 L18 73 L30 79" />
          <Line d="M146 111 L155 112" accent={mark} />
        </>
      )}
    </Sketch>
  );
}

export function HandSketch({ accent = "red", className }: { accent?: Accent; className?: string }) {
  return (
    <Sketch viewBox="0 0 200 140" className={className}>
      <Line d="M29 123 L48 96 C53 89 48 77 54 69 L76 41 Q82 34 87 40 Q90 44 85 52 L73 72 M72 73 L103 42 Q110 36 114 42 Q118 47 111 54 L91 75" />
      <Line d="M94 72 L121 50 Q128 46 132 51 Q135 57 128 63 L106 84 M109 82 L131 66 Q138 62 142 68 Q146 73 139 80 L114 104 Q102 119 86 119 L72 135" />
      <Line d="M54 96 Q64 82 73 83 C84 84 80 96 73 101" accent={accent} />
      <Line d="M48 96 Q57 105 64 112 M25 121 L41 137 M85 118 Q94 113 99 106" />
      <Line d="M116 110 L155 24 L163 17 L165 29 L125 115 L114 124 L116 110 M116 110 L125 115 M114 124 L118 122" />
      <Line d="M151 33 L160 37" accent={accent} />
      <Line d="M142 123 Q159 116 181 121 M151 107 L157 112 L174 94" />
    </Sketch>
  );
}

export function NotebookSketch({ accent = "blue", className }: { accent?: Accent; className?: string }) {
  return (
    <Sketch viewBox="0 0 200 140" className={className}>
      <path
        d="M24 28 Q62 17 98 33 Q137 15 178 27 L174 117 Q135 106 100 124 Q64 110 28 121 L24 28"
        className="fill-quiet-canvas-alt"
        vectorEffect="non-scaling-stroke"
      />
      <Line d="M98 33 Q94 78 100 124 M34 22 Q69 14 95 27 M106 24 Q141 12 171 21 M29 126 Q65 116 97 129 M104 130 Q143 113 176 122" />
      <Line d="M40 43 Q60 37 83 45 M41 55 Q61 50 83 57 M43 70 Q60 64 82 72 M44 83 Q61 78 75 83 M115 44 Q138 35 162 41 M116 57 Q138 49 161 53 M116 72 Q138 64 153 68 M117 86 Q137 78 162 83 M65 98 L72 103 L84 89" />
      <Line d="M44 55 L53 53" accent={accent} />
    </Sketch>
  );
}

export function RuleSketch({ accent = "ochre", className }: { accent?: Accent; className?: string }) {
  return (
    <Sketch viewBox="0 0 200 140" className={className}>
      <Line d="M53 119 L48 22 Q95 16 146 23 L153 114 M59 125 Q107 116 159 122 M61 38 Q99 31 132 37 M64 52 Q94 47 130 50 M66 68 Q89 63 117 67" />
      <Line d="M78 88 Q88 82 101 88 M80 99 Q94 94 115 98 M121 74 Q150 60 166 75 M160 64 L168 75 L157 81" />
      <Line d="M87 99 L96 98" accent={accent} />
      <Line d="M26 47 L34 51 M29 28 L36 35 M44 10 L46 15 M172 36 L180 31" />
    </Sketch>
  );
}

export function ArrowSketch({
  kind = "down",
  className,
}: {
  kind?: "down" | "across" | "both-horizontal" | "both-vertical" | "hook" | "return" | "brace" | "correction";
  className?: string;
}) {
  const geometry = {
    down: { box: "0 0 40 60", d: "M19 4 Q12 24 22 51 M12 42 L22 53 L29 40" },
    across: { box: "0 0 120 50", d: "M5 31 Q54 8 111 25 M99 15 L113 25 L99 33" },
    "both-horizontal": {
      box: "0 0 120 50",
      d: "M12 17 Q59 5 108 17 M96 9 L109 17 L96 25 M108 34 Q59 46 12 34 M24 26 L11 34 L24 42",
    },
    "both-vertical": {
      box: "0 0 40 60",
      d: "M12 48 Q4 30 12 12 M4 25 L12 11 L20 25 M28 12 Q36 30 28 48 M20 35 L28 49 L36 35",
    },
    hook: { box: "0 0 100 70", d: "M82 15 C43 65 10 48 25 14 M15 25 L26 12 L34 27" },
    return: { box: "0 0 800 90", d: "M700 8 C774 95 38 107 100 17 M89 28 L100 15 L107 31" },
    brace: { box: "0 0 800 70", d: "M398 5 Q403 22 378 23 L50 29 Q18 28 22 58 M408 23 L751 27 Q787 28 778 59" },
    correction: { box: "0 0 800 90", d: "M700 4 C730 96 270 96 300 4 M290 17 L300 4 L310 17" },
  }[kind];
  return (
    <Sketch viewBox={geometry.box} className={className}>
      <Line d={geometry.d} />
    </Sketch>
  );
}
