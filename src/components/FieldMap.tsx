import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { sites } from "../data/fieldwork";
import { HANGARAM, HUB, LAND_H, LAND_TOP, MAP_W, seoulGu } from "../data/seoulMap";

// 현장 12대 (12/17 Rom 확정 시안 23. 12/28 전국 지도와 비교한 뒤 이 모습으로 되돌림. 메모창은 그림자 없이 테두리)
// - 묶음 탭을 고르면 서울 지도 위에 그 묶음의 장소 이름 칩이 뜹니다. 서울 밖은 아래 '그 외' 줄에 칩으로 둡니다.
// - 칩을 누르면 그 칩 바로 아래에 메모창이 열리고, 아래 내용은 메모창 길이만큼 내려갑니다.
// - 같은 칩을 다시 누르거나, 닫기·빈 곳·Esc로 닫습니다. 이전·다음 버튼은 두지 않습니다.
// - 사진은 원본 화질이 낮아 뺐습니다(원본을 구하면 메모창 맨 위에 다시 넣기).
// - 메모창 순서: 이름 → 장소 정보 → 큰 문장 → 사용해 보니(나머지 관찰) → 관람약자를 위한 것('없습니다.'면 칸을 뺌)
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
const groupOf: Record<string, GroupKey> = {};
groups.forEach((g) => g.ids.forEach((id) => (groupOf[id] = g.key)));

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

// 서울 지도 위 칩: 핀에서 떨어진 거리(지도 단위)와 칩이 뻗는 방향. 탭마다 서울 칩이 3개를 넘지 않아 겹치지 않습니다.
type Dir = "nw" | "w" | "sw" | "n" | "ne" | "e";
const fan: Record<string, [number, number, Dir]> = {
  palace: [-70, -62, "nw"],
  gogung: [-92, 18, "w"],
  minsok: [-20, -92, "n"],
  gongye: [92, -6, "e"],
  pascucci: [-54, 58, "sw"],
  sejong: [-78, 58, "sw"],
  mmca: [78, -58, "ne"],
  hangaram: [-24, 46, "sw"],
};
const seoulIds = new Set(Object.keys(fan));
const guOf: Record<string, string> = { hangaram: "서초구" };
const pinOf = (id: string) => (id === "hangaram" ? HANGARAM : HUB);
const outside = [
  { label: "경기 이천", ids: ["hillmadang", "dojaMuseum"] },
  { label: "경북 경주", ids: ["wolji", "cheonmachong"] },
];
const regionOf = (id: string) =>
  seoulIds.has(id) ? "서울" : outside.find((r) => r.ids.includes(id))!.label;

// 마지막 두 어절을 붙여 끝 단어가 혼자 줄에 남지 않게(text-wrap: pretty를 모르는 브라우저 대비)
const glue = (t: string) => t.replace(/\s+(\S+)$/, "\u00a0$1");

function Memo({ id, onClose }: { id: string; onClose: () => void }) {
  const s = sites[id];
  const lead = head[id];
  const rest = s.use.filter((t) => t !== lead);
  const care = s.care.filter((t) => t !== lead && t !== "없습니다.");
  return (
    <>
      <button type="button" className="fmemo__x" onClick={onClose}>
        닫기
      </button>
      <h4 className="fmemo__name">{s.name}</h4>
      <p className="fmemo__meta">
        {regionOf(id)} · {s.where} · {s.form}
      </p>
      <p className="fmemo__lead">{glue(lead)}</p>
      {rest.length > 0 && (
        <div className="fmemo__sec">
          <p className="fmemo__lab">사용해 보니</p>
          <ul className="fmemo__list">
            {rest.map((t) => (
              <li key={t}>{glue(t)}</li>
            ))}
          </ul>
        </div>
      )}
      {care.length > 0 && (
        <div className="fmemo__sec">
          <p className="fmemo__lab">관람약자를 위한 것</p>
          <ul className="fmemo__list">
            {care.map((t) => (
              <li key={t}>{glue(t)}</li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

export function FieldMap() {
  const [tab, setTab] = useState<GroupKey>("none");
  const [cur, setCur] = useState<string | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const memoRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pos, setPos] = useState<{
    top: number;
    left: number;
    width: number;
    nx: number;
  } | null>(null);
  const [pad, setPad] = useState(0);

  const close = useCallback((focusChip = false) => {
    setCur((id) => {
      if (focusChip && id) chipRefs.current[id]?.focus();
      return null;
    });
  }, []);

  const pick = (id: string) => setCur((c) => (c === id ? null : id));
  const pickTab = (k: GroupKey) => {
    setTab(k);
    setCur(null);
  };
  const onTabKey = (e: KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + groups.length) % groups.length;
    tabRefs.current[n]?.focus();
    pickTab(groups[n].key);
  };

  // 서울 칩: 칩 바로 아래에 메모창을 놓고, 지도 밖으로 내려가면 그만큼 아래 내용을 밉니다.
  const place = useCallback(() => {
    const wrap = wrapRef.current;
    if (!cur || !wrap || !seoulIds.has(cur)) {
      setPos(null);
      setPad(0);
      return;
    }
    const chip = chipRefs.current[cur];
    if (!chip) return;
    const W = wrap.getBoundingClientRect();
    const C = chip.getBoundingClientRect();
    const wide = window.matchMedia("(min-width: 56rem)").matches;
    const width = Math.min(W.width, wide ? 460 : W.width);
    const cx = C.left + C.width / 2 - W.left;
    const left = Math.max(0, Math.min(W.width - width, cx - width / 2));
    const top = C.bottom - W.top + 12;
    setPos({ top, left, width, nx: cx - left });
    const h = memoRef.current?.offsetHeight ?? 0;
    const mapH = wrap.querySelector("svg")?.getBoundingClientRect().height ?? 0;
    setPad(Math.max(0, top + h + 20 - mapH));
  }, [cur]);

  useLayoutEffect(place, [place, tab]);
  useEffect(() => {
    if (!cur) return;
    const ro = new ResizeObserver(() => place());
    if (memoRef.current) ro.observe(memoRef.current);
    window.addEventListener("resize", place);
    // 메모창 자리가 정해진 다음에 움직여야 위쪽 메뉴에 가리지 않습니다
    const raf = requestAnimationFrame(() =>
      memoRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }),
    );
    const onKey = (e: globalThis.KeyboardEvent) =>
      e.key === "Escape" && close(true);
    const onDown = (e: PointerEvent) => {
      const t = e.target as Element;
      if (!t.closest(".fmemo, .fchip, .ftabs")) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", place);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [cur, place, close]);

  const g = groups.find((x) => x.key === tab)!;
  const inSeoul = g.ids.filter((id) => seoulIds.has(id));
  const hubUsed = inSeoul.some((id) => id !== "hangaram");
  const guOn = new Set(inSeoul.map((id) => guOf[id] ?? "종로구"));

  const chip = (id: string, style?: CSSProperties, dir?: Dir) => (
    <button
      key={id}
      ref={(el) => {
        chipRefs.current[id] = el;
      }}
      type="button"
      className={`fchip${dir ? ` fchip--${dir}` : ""}${cur === id ? " is-on" : ""}`}
      style={style}
      aria-pressed={cur === id}
      aria-expanded={cur === id}
      onClick={() => pick(id)}
    >
      {nameOf(id)}
    </button>
  );

  return (
    <div className="fmap">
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

      <div
        className="fmap__seoul"
        ref={wrapRef}
        style={{ paddingBottom: pad || undefined }}
        role="tabpanel"
      >
        <div className="fmap__canvas">
          <svg
            viewBox={`0 ${LAND_TOP} ${MAP_W} ${LAND_H}`}
            role="img"
            aria-label="서울 지도. 고른 묶음의 장소가 있는 구를 진하게 칠했습니다."
          >
            {seoulGu.map((gu) => (
              <path
                key={gu.name}
                d={gu.d}
                className={guOn.has(gu.name) ? "fgu is-on" : "fgu"}
              />
            ))}
            {inSeoul.map((id) => {
              const [px, py] = pinOf(id);
              const [dx, dy] = fan[id];
              return (
                <line
                  key={id}
                  x1={px}
                  y1={py}
                  x2={px + dx}
                  y2={py + dy}
                  className="flead"
                />
              );
            })}
            {hubUsed && (
              <circle cx={HUB[0]} cy={HUB[1]} r={6} className="fpin" />
            )}
            {inSeoul.includes("hangaram") && (
              <circle
                cx={HANGARAM[0]}
                cy={HANGARAM[1]}
                r={6}
                className="fpin"
              />
            )}
            {hubUsed && (
              <text x={HUB[0] + 12} y={HUB[1] + 42} className="fhub">
                광화문 일대
              </text>
            )}
          </svg>
          {inSeoul.map((id) => {
            const [px, py] = pinOf(id);
            const [dx, dy, dir] = fan[id];
            return chip(
              id,
              {
                left: `${((px + dx) / MAP_W) * 100}%`,
                top: `${((py + dy - LAND_TOP) / LAND_H) * 100}%`,
              },
              dir,
            );
          })}
        </div>
        {cur && seoulIds.has(cur) && (
          <div
            ref={memoRef}
            className="fmemo"
            role="region"
            aria-label={`${sites[cur].name} 관찰 내용`}
            style={
              pos
                ? ({
                    top: pos.top,
                    left: pos.left,
                    width: pos.width,
                    "--nx": `${pos.nx}px`,
                  } as CSSProperties)
                : { visibility: "hidden" }
            }
          >
            <Memo id={cur} onClose={() => close(true)} />
          </div>
        )}
      </div>

      <div className="fmap__out">
        <p className="fmap__outt">그 외</p>
        {outside.map((r) => {
          const ids = r.ids.filter((id) => groupOf[id] === tab);
          const open = ids.find((id) => id === cur);
          return (
            <div key={r.label}>
              <div className="fmap__row">
                <span className="fmap__reg">{r.label}</span>
                {ids.length ? (
                  ids.map((id) => chip(id))
                ) : (
                  <span className="fmap__none">해당하는 곳 없음</span>
                )}
              </div>
              {open && (
                <div
                  ref={memoRef}
                  className="fmemo fmemo--flow"
                  role="region"
                  aria-label={`${sites[open].name} 관찰 내용`}
                  style={
                    {
                      "--nx": `${(chipRefs.current[open]?.offsetLeft ?? 0) + (chipRefs.current[open]?.offsetWidth ?? 0) / 2}px`,
                    } as CSSProperties
                  }
                >
                  <Memo id={open} onClose={() => close(true)} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
