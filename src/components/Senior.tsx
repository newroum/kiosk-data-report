import type { ReactNode } from 'react'

// 말풍선 옆 시니어 인물. 관람약자 일러스트(crowd-all.webp)의 할머니·할아버지를 어깨까지만 선으로 다시 그렸습니다.
// 벡터라서 크게 보아도 흐려지지 않고, 표정(mood)만 바꿔 쓸 수 있습니다.
// 장마다 한 사람이 끝까지 말합니다: 퀴즈 = 할아버지, 고궁 = 할머니, 카페 = 할아버지.
export type SeniorPerson = 'grandma' | 'grandpa'
export type SeniorMood = 'hopeful' | 'puzzled' | 'curious' // 기대 · 갸웃 · 궁금

type Face = { brows: string; mouth: string }

const GRANDMA: Record<SeniorMood, Face> = {
  hopeful: {
    brows: 'M417 547C420 531 431 526 446 529M548 503C560 496 571 499 581 508',
    mouth: 'M487 697C510 724 552 719 571 690',
  },
  puzzled: {
    brows: 'M414 545C420 532 431 528 446 530M543 487C556 474 573 474 586 487',
    mouth: 'M500 707C512 700 522 712 533 705C541 700 548 699 556 702',
  },
  curious: {
    brows: 'M412 535C416 518 430 512 446 516M545 490C558 480 573 482 584 493',
    mouth: 'M518 706A13 15 -12 1 0 544 700A13 15 -12 1 0 518 706Z',
  },
}

const GRANDPA: Record<SeniorMood, Face> = {
  hopeful: {
    brows: 'M893 300C899 284 914 277 930 278M1038 253C1055 249 1068 254 1078 263',
    mouth: 'M973 456C1000 479 1052 475 1070 437',
  },
  puzzled: {
    brows: 'M892 300C899 286 914 279 930 280M1034 234C1050 221 1069 223 1082 238',
    mouth: 'M985 462C998 453 1010 467 1024 458C1034 451 1044 450 1054 453',
  },
  curious: {
    brows: 'M888 286C894 269 911 261 929 263M1036 238C1053 232 1069 237 1081 248',
    mouth: 'M1009 462A15 17 -12 1 0 1039 455A15 17 -12 1 0 1009 462Z',
  },
}

function Grandma({ face, tilt }: { face: Face; tilt: number }) {
  return (
    <>
      <path className="senior__ink" d="M62 1000C100 905 180 850 300 818L400 780H530C610 820 660 860 680 930L692 1000Z" />
      <path className="senior__paper" d="M376 806L402 778H530L562 812L572 905L588 1000H458C456 960 448 925 432 905Z" />
      <path d="M402 780C410 825 450 860 500 880C525 865 535 830 530 790M376 806C392 850 410 890 440 925C460 925 475 905 486 890M520 882C535 905 555 920 568 915L562 812" />
      <circle className="senior__dot" cx="509" cy="928" r="11" />
      <path className="senior__strap" d="M318 836C345 870 356 930 356 1000" />
      <g transform={tilt ? `rotate(${tilt} 470 790)` : undefined}>
        <path
          className="senior__paper senior__fill"
          d="M285 425C310 345 370 335 405 345C440 305 495 318 515 350C580 350 610 385 615 430C680 435 695 495 660 525C700 560 690 610 650 632C640 730 580 790 490 788L430 778C410 775 400 765 390 757C365 772 345 765 335 745C290 750 270 735 268 700C195 690 190 630 220 600C195 555 200 465 275 445Z"
        />
        <path d="M285 425C305 345 370 335 405 345C440 305 495 318 515 350M532 357C585 357 610 385 615 430C680 435 695 495 660 525C700 560 690 610 650 632M275 445C200 465 195 555 240 590M220 600C190 630 195 690 270 697C268 735 290 750 335 745C345 765 365 772 390 757" />
        <path d="M500 410C430 385 435 450 422 484C410 520 370 530 330 525M375 540C365 565 345 580 312 580M350 588C370 640 340 680 280 675M520 415C600 432 640 540 645 630C640 740 570 790 490 788M295 685C305 720 330 728 355 723C375 755 405 775 430 778" />
        <path d="M500 598C512 588 525 585 540 588M420 620L358 633" />
        <circle className="senior__paper" cx="460" cy="610" r="40" />
        <circle className="senior__paper" cx="578" cy="585" r="40" />
        <ellipse className="senior__dot" cx="463" cy="607" rx="11" ry="15" />
        <ellipse className="senior__dot" cx="572" cy="584" rx="11" ry="15" />
        <path d="M535 618C560 632 556 656 530 655" />
        <path className="senior__thin" d="M482 678C465 690 460 710 461 728M575 660C590 674 595 690 595 704" />
        <path d={face.brows} />
        <path d={face.mouth} />
      </g>
    </>
  )
}

function Grandpa({ face, tilt }: { face: Face; tilt: number }) {
  return (
    <>
      <path className="senior__paper senior__fill" d="M668 850C675 750 710 660 775 630L900 560H1110L1232 612C1290 660 1310 760 1325 850Z" />
      <path d="M668 850C675 750 710 660 775 630M1232 612C1290 660 1310 760 1325 850" />
      <path className="senior__ink" d="M900 538C850 555 800 595 775 634C815 690 832 760 828 850H1244C1236 760 1232 690 1230 612C1200 575 1160 550 1115 532Z" />
      <path className="senior__paper" d="M900 538L960 664L1038 735L1096 655L1118 532Z" />
      <path d="M955 555C975 580 1000 598 1022 606C1040 590 1055 570 1066 548M1010 614L960 664M1046 612L1096 655" />
      <ellipse className="senior__dot" cx="1037" cy="655" rx="9" ry="15" />
      <g transform={tilt ? `rotate(${tilt} 1005 550)` : undefined}>
        <path
          className="senior__paper senior__fill"
          d="M818 168C860 110 920 98 1000 102C1100 110 1150 200 1152 318C1205 300 1215 390 1160 408C1160 460 1145 495 1110 525C1060 565 960 565 905 530C880 510 865 490 858 468C815 475 790 455 785 420C780 390 795 370 808 372C780 310 770 240 818 168Z"
        />
        <path d="M818 168C860 110 920 98 970 100M1002 103C1100 110 1150 200 1152 318C1205 300 1215 390 1162 408M1155 370C1165 440 1150 490 1110 525C1060 565 960 565 905 530C880 510 865 490 860 470M830 385C800 363 780 390 785 420C790 455 815 475 850 467M814 178C772 240 780 310 808 370" />
        <path d="M824 156C865 143 898 158 918 185M928 127C945 140 957 155 962 178M1005 135L1010 165M1060 176C1090 181 1115 190 1135 205M1115 233L1145 250M848 235C820 249 805 265 797 290M840 290L806 325" />
        <ellipse className="senior__dot" cx="940" cy="359" rx="12" ry="16" />
        <ellipse className="senior__dot" cx="1059" cy="334" rx="12" ry="16" />
        <path d="M1013 348C1022 366 1040 380 1037 394C1032 407 1018 405 1006 404" />
        <path className="senior__thin" d="M963 430C945 450 942 475 945 497M1070 405C1090 420 1100 440 1106 466" />
        <path d={face.brows} />
        <path d={face.mouth} />
      </g>
    </>
  )
}

// label: 화면을 읽어 주는 도구가 읽을 설명. 표정까지 적습니다.
export function Senior({ person, mood, label }: { person: SeniorPerson; mood: SeniorMood; label: string }) {
  // 갸웃할 때만 고개를 기울입니다.
  const tilt = mood === 'puzzled' ? -9 : 0
  const [viewBox, body]: [string, ReactNode] =
    person === 'grandma'
      ? ['40 272 680 700', <Grandma face={GRANDMA[mood]} tilt={tilt} />]
      : ['655 82 680 700', <Grandpa face={GRANDPA[mood]} tilt={tilt} />]
  return (
    <svg className="senior" viewBox={viewBox} role="img" aria-label={label}>
      {body}
    </svg>
  )
}
