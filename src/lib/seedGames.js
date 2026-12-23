/**
 * 임시 저장소용 예시 데이터 (Supabase 연결 전 개발용)
 * 룰 설명은 전통 게임을 직접 요약한 글이다.
 */
const SLUG = { 윷놀이: "yut", 오목: "omok", 체스: "chess", 마피아: "mafia", 도미노: "domino", 원카드: "onecard" };
const withImages = (game) => ({
  ...game,
  coverUrl: `/illustrations/${SLUG[game.title]}-cover.svg`,
  playImage: `/illustrations/${SLUG[game.title]}-play.svg`,
  setupImage: "",
  winImage: "",
});

const RAW = [
  {
    title: "윷놀이",
    summary: "윷 네 개를 던져 말 네 개를 먼저 내보내는 우리 전통 놀이",
    category: "전통",
    difficulty: "easy",
    playersMin: 2,
    playersMax: 8,
    playTime: 30,
    setup: "두 편으로 나누고 각 편이 말 4개를 준비합니다.\n윷판과 윷가락 4개를 가운데 둡니다.",
    howToPlay:
      "윷을 던져 나온 결과만큼 말을 옮깁니다.\n도 1칸, 개 2칸, 걸 3칸, 윷 4칸, 모 5칸입니다.\n윷이나 모가 나오면 한 번 더 던집니다.\n상대 말을 잡으면 한 번 더 던지고, 내 말끼리 겹치면 업어서 함께 움직입니다.",
    winCondition: "말 4개를 모두 먼저 출구로 내보내는 편이 이깁니다.",
  },
  {
    title: "오목",
    summary: "바둑판에 돌을 번갈아 놓아 다섯 개를 먼저 잇는 게임",
    category: "전략",
    difficulty: "easy",
    playersMin: 2,
    playersMax: 2,
    playTime: 15,
    setup: "바둑판과 흑돌, 백돌을 준비합니다. 흑이 먼저 둡니다.",
    howToPlay: "두 사람이 번갈아 빈 교차점에 자기 돌을 하나씩 놓습니다.\n한 번 놓은 돌은 옮기거나 빼지 않습니다.",
    winCondition: "가로, 세로, 대각선 중 한 방향으로 자기 돌 5개를 먼저 연속으로 놓으면 이깁니다.",
  },
  {
    title: "체스",
    summary: "여섯 종류의 말로 상대 킹을 몰아붙이는 전략 게임",
    category: "전략",
    difficulty: "hard",
    playersMin: 2,
    playersMax: 2,
    playTime: 60,
    setup: "8×8 판의 양 끝 두 줄에 각자 말 16개를 배치합니다.\n오른쪽 아래 칸이 흰색이 되도록 판을 놓고, 백이 먼저 둡니다.",
    howToPlay:
      "한 턴에 말 하나를 움직입니다.\n폰은 앞으로 한 칸(첫 이동은 두 칸)이고 대각선으로 잡습니다.\n나이트는 L자로, 비숍은 대각선, 룩은 직선, 퀸은 모든 방향, 킹은 한 칸씩 움직입니다.\n상대 말이 있는 칸으로 가면 그 말을 잡습니다.",
    winCondition: "상대 킹이 공격받고 피할 방법이 없는 상태(체크메이트)를 만들면 이깁니다.",
  },
  {
    title: "마피아",
    summary: "밤에는 마피아가, 낮에는 시민이 움직이는 대화형 추리 게임",
    category: "추리",
    difficulty: "normal",
    playersMin: 6,
    playersMax: 15,
    playTime: 40,
    setup: "진행자 한 명을 정하고, 나머지에게 몰래 역할(마피아, 경찰, 의사, 시민)을 나눠 줍니다.",
    howToPlay:
      "밤: 모두 눈을 감고, 마피아는 제거할 사람을, 의사는 살릴 사람을, 경찰은 조사할 사람을 고릅니다.\n낮: 밤의 결과를 듣고 토론한 뒤 투표로 한 명을 탈락시킵니다.\n이 과정을 반복합니다.",
    winCondition: "시민 팀은 마피아를 모두 찾아내면, 마피아 팀은 마피아 수가 시민 수 이상이 되면 이깁니다.",
  },
  {
    title: "도미노",
    summary: "같은 숫자끼리 타일을 이어 붙여 손패를 먼저 없애는 게임",
    category: "전통",
    difficulty: "easy",
    playersMin: 2,
    playersMax: 4,
    playTime: 20,
    setup: "도미노 타일을 뒤집어 섞고 각자 7개(3~4인은 5개)씩 가져옵니다. 남은 타일은 더미로 둡니다.",
    howToPlay:
      "첫 타일을 내려놓고, 차례대로 줄의 양 끝 숫자와 같은 숫자가 있는 타일을 이어 붙입니다.\n낼 수 없으면 더미에서 한 장 가져옵니다.",
    winCondition: "손에 든 타일을 먼저 모두 내려놓은 사람이 이깁니다.",
  },
  {
    title: "원카드",
    summary: "같은 무늬나 숫자를 내며 카드를 먼저 털어내는 카드 게임",
    category: "카드",
    difficulty: "easy",
    playersMin: 2,
    playersMax: 6,
    playTime: 20,
    setup: "트럼프 카드를 섞어 각자 7장씩 나눠 주고, 한 장을 뒤집어 놓습니다.",
    howToPlay:
      "바닥 카드와 무늬나 숫자가 같은 카드를 한 장 냅니다.\n낼 카드가 없으면 더미에서 한 장 가져옵니다.\n공격 카드(2, A, 조커)를 맞으면 정해진 장수만큼 가져옵니다.\n카드가 한 장 남으면 \"원카드!\"를 외칩니다.",
    winCondition: "손에 든 카드를 먼저 모두 내는 사람이 이깁니다.",
  },
];

export const SEED_GAMES = RAW.map(withImages);
