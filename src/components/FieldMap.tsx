import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { sites } from "../data/fieldwork";
import { KOREA_H, KOREA_PIN, koreaPath } from "../data/koreaMap";

// 현장 12대 (12/28 Rom: 휴대폰에서 메모창이 지도를 가려 다시 디자인)
// - 묶음 탭 → 전국 지도 → 그 묶음의 장소 목록. 지도와 목록은 같은 번호로 이어집니다.
// - 목록에는 장소 이름과 핵심 평가(큰 문장)가 늘 보입니다. 누르면 그 자리에서 상세가 펼쳐지고, 지도는 가리지 않습니다.
// - 지도의 이름을 누르면 목록의 같은 장소가 펼쳐집니다. 다시 누르거나 Esc로 닫습니다. 한 번에 한 곳만 펼칩니다.
// - 노랑은 지금 고른 장소에만 씁니다.
// - 사진은 원본 화질이 낮아 뺐습니다.
// - 상세 순서: 사용해 보니(나머지 관찰) → 관람약자를 위한 것('없습니다.'면 뺌)
// - 큰 문장은 관찰 문장 가운데 하나를 그대로 고릅니다. 새로 쓰지 않습니다.

type GroupKey = "none" | "hard" | "good";
const groups: { key: GroupKey; tab: string; ids: string[] }[] = [
  {
    key: "none",
    tab: "도움 기능 없음",
    ids: ["palace", "hangaram", "gogung", "hillmadang", "wolji"],
  },
  { key: "hard", tab: "있어도 어려움", ids: ["pascucci", "gongye", "minsok"] },
  {
    key: "good",
    tab: "잘 갖춤",
    ids: ["sejong", "mmca", "dojaMuseum", "cheonmachong"],
  },
];

const head: Record<string, string> = {
  palace: "고른 수량과 수량을 지우는 버튼이 둘 다 '0'으로 적혀 있습니다.",
  hangaram:
    "현장에서 입장권을 살 수 없는데도 '티켓 예매' 버튼이 있어서 헷갈립니다.",
  hillmadang: "화면 전체가 흑백이라 버튼과 버튼이 아닌 곳을 구분하기 어렵습니다.",
  wolji: "고르기 → 결제 → 끝, 세 단계로 간결합니다.",
  gogung: "벽면 대형 화면의 글자를 키울 수 없습니다.",
  pascucci:
    "확대, 고대비, 휠체어 그림 버튼이 있지만 찾기 어려운 자리에 있습니다.",
  gongye: "대형 화면의 메뉴 구성이 너무 실험적이라 사용하기 어렵습니다.",
  minsok: "관람약자를 위한 설치물이 아주 적은 전시물에만 있습니다.",
  sejong:
    "높이 조절 버튼, 돋보기 버튼, 음성 안내(다시 듣기), 어두운 화면을 지원합니다.",
  dojaMuseum: "음성 안내, 고대비 모드, 화면 확대를 지원합니다.",
  cheonmachong: "자원봉사자가 한 사람씩 옆에서 안내합니다.",
  mmca: "쉬운 글로 적은 설명 자료가 있습니다.",
};
const chipName: Record<string, string> = {
  hillmadang: "힐마당 카페",
  pascucci: "서울역사박물관 카페",
};
const nameOf = (id: string) => chipName[id] ?? sites[id].short;

// 마지막 두 어절을 붙여 끝 단어가 혼자 줄에 남지 않게(text-wrap: pretty를 모르는 브라우저 대비)
const glue = (t: string) => t.replace(/\s+(\S+)$/, "\u00a0$1");

function Detail({ id }: { id: string }) {
  const s = sites[id];
  const lead = head[id];
  const parts = [
    { label: "사용해 보니", lines: s.use.filter((t) => t !== lead) },
    {
      label: "관람약자를 위한 것",
      lines: s.care.filter((t) => t !== lead && t !== "없습니다."),
    },
  ].filter((p) => p.lines.length > 0);
  return (
    <>
      <p className="fplace__meta">
        {s.name} · {s.where} · {s.form}
      </p>
      {parts.map((p) => (
        <div key={p.label} className="fplace__part">
          <h4>{p.label}</h4>
          <ul>
            {p.lines.map((t) => (
              <li key={t}>{glue(t)}</li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

// 전국 지도(12/28 Rom: 서울 지도만 있으면 이천과 경주가 빠진 것처럼 보여서 바꿈).
// 세 지역을 똑같은 점으로 찍고, 해당하는 장소가 없는 지역도 빈 점과 '해당하는 곳 없음'으로 남깁니다.
// at: 점의 위치, y: 지역 이름의 높이(지도 단위). 서울은 장소가 많게는 3곳이라 자리를 넓게 둡니다.
const BOX_W = 358;
const NAME_X = 212;
const regions = [
  { name: "서울", y: 2 },
  { name: "경기 이천", y: 158 },
  { name: "경북 경주", y: 246 },
];
const regionOf = (id: string) =>
  id === "hillmadang" || id === "dojaMuseum"
    ? "경기 이천"
    : id === "wolji" || id === "cheonmachong"
      ? "경북 경주"
      : "서울";

function KoreaMap({
  list,
  cur,
  pick,
}: {
  list: string[];
  cur: string | null;
  pick: (id: string) => void;
}) {
  const shown = regions.map((r) => ({
    ...r,
    at: KOREA_PIN[r.name],
    ids: list.filter((id) => regionOf(id) === r.name),
  }));
  return (
    <div className="kmap">
      <svg
        viewBox={`0 0 ${BOX_W} ${KOREA_H}`}
        role="img"
        aria-label="전국 지도. 서울, 경기 이천, 경북 경주에 점을 찍었습니다."
      >
        <path d={koreaPath} className="kland" />
        {shown.map((r) => {
          const on = !!cur && r.ids.includes(cur);
          const [x, y] = r.at;
          return (
            <g
              key={r.name}
              className={`kpt${r.ids.length ? "" : " is-none"}${on ? " is-on" : ""}`}
            >
              {r.ids.length > 0 && (
                <path d={`M${x},${y}L${NAME_X - 30},${r.y + 12}H${NAME_X - 8}`} />
              )}
              <circle cx={x} cy={y} r={6} />
            </g>
          );
        })}
      </svg>
      {shown.map((r) => (
        <div
          key={r.name}
          className={`kreg${r.ids.length ? "" : " is-none"}`}
          style={{
            left: `${(NAME_X / BOX_W) * 100}%`,
            top: `${(r.y / KOREA_H) * 100}%`,
          }}
        >
          <p>
            {r.name}
            {r.ids.length === 0 && <span> 해당하는 곳 없음</span>}
          </p>
          {r.ids.map((id) => (
            <button
              key={id}
              type="button"
              className={cur === id ? "is-on" : ""}
              aria-pressed={cur === id}
              onClick={() => pick(id)}
            >
              <span className="fnum">{list.indexOf(id) + 1}</span>
              <span className="kreg__name">{nameOf(id)}</span>
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

const sorted = (ids: string[]) =>
  regions.flatMap((r) => ids.filter((id) => regionOf(id) === r.name));
// 12대에 붙이는 번호(1~12). 묶음 순서대로 이어집니다.
const all = groups.flatMap((g) => sorted(g.ids));

// 12대 모아 보기: 묶음마다 한 줄, 키오스크 한 대가 그림 하나입니다.
// 이름을 누르면 아래 목록이 그 묶음으로 바뀌고, 키오스크를 누르면 그 장소가 펼쳐집니다.
function Twelve({
  tab,
  cur,
  pickTab,
  pickIn,
}: {
  tab: GroupKey;
  cur: string | null;
  pickTab: (k: GroupKey) => void;
  pickIn: (k: GroupKey, id: string) => void;
}) {
  return (
    <div className="ftw">
      {groups.map((g) => (
        <div key={g.key} className={`ftw__row${tab === g.key ? " is-tab" : ""}`}>
          <button
            type="button"
            className="ftw__name"
            aria-pressed={tab === g.key}
            onClick={() => pickTab(g.key)}
          >
            <span>{g.tab}</span>
            <b>{g.ids.length}대</b>
          </button>
          <div className="ftw__units">
            {sorted(g.ids).map((id) => (
              <button
                key={id}
                type="button"
                className={`ftw__one${cur === id ? " is-on" : ""}`}
                aria-label={`${all.indexOf(id) + 1}번 ${nameOf(id)}`}
                aria-pressed={cur === id}
                onClick={() => pickIn(g.key, id)}
              >
                <span>{all.indexOf(id) + 1}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function FieldMap({ view = "map" }: { view?: "map" | "twelve" }) {
  const [tab, setTab] = useState<GroupKey>("none");
  const [cur, setCur] = useState<string | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const itemRefs = useRef<Record<string, HTMLLIElement | null>>({});

  const pick = (id: string) => setCur((c) => (c === id ? null : id));
  const pickTab = (k: GroupKey) => {
    setTab(k);
    setCur(null);
  };
  const pickIn = (k: GroupKey, id: string) => {
    setTab(k);
    pick(id);
  };
  const onTabKey = (e: KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + groups.length) % groups.length;
    tabRefs.current[n]?.focus();
    pickTab(groups[n].key);
  };

  // 펼친 장소가 화면 밖이면 보일 만큼만 움직입니다. 그래야 지도가 되도록 함께 남습니다.
  useEffect(() => {
    if (!cur) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    itemRefs.current[cur]?.scrollIntoView({
      behavior: still ? "auto" : "smooth",
      block: "nearest",
    });
    const onKey = (e: globalThis.KeyboardEvent) =>
      e.key === "Escape" && setCur(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [cur]);

  const g = groups.find((x) => x.key === tab)!;
  const list = sorted(g.ids);
  const twelve = view === "twelve";

  return (
    <div className="fmap">
      {twelve ? (
        <Twelve tab={tab} cur={cur} pickTab={pickTab} pickIn={pickIn} />
      ) : (
        <>
      <div className="ftabs" role="tablist" aria-label="키오스크 묶음">
        {groups.map((x, i) => (
          <button
            key={x.key}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            aria-selected={tab === x.key}
            tabIndex={tab === x.key ? 0 : -1}
            onClick={() => pickTab(x.key)}
            onKeyDown={(e) => onTabKey(e, i)}
          >
            {x.tab}
          </button>
        ))}
      </div>

      <div className="fmap__canvas">
        <KoreaMap list={list} cur={cur} pick={pick} />
      </div>
        </>
      )}

      {twelve && <h3 className="ftw__h">{g.tab} {g.ids.length}대</h3>}
      <ol className="fplaces">
        {list.map((id, i) => {
          const open = cur === id;
          return (
            <li
              key={id}
              ref={(el) => {
                itemRefs.current[id] = el;
              }}
              className={`fplace${open ? " is-on" : ""}`}
            >
              <button
                type="button"
                className="fplace__btn"
                aria-expanded={open}
                aria-controls={`fplace-${id}`}
                onClick={() => pick(id)}
              >
                <span className="fnum">{twelve ? all.indexOf(id) + 1 : i + 1}</span>
                <span className="fplace__name">{nameOf(id)}</span>
                <span className="fplace__where">{regionOf(id)}</span>
                <span className="fplace__sign" aria-hidden="true" />
                <span className="fplace__lead">{glue(head[id])}</span>
              </button>
              <div className="fplace__more" id={`fplace-${id}`} hidden={!open}>
                <Detail id={id} />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
