/**
 * Korean-only landing page at /ko/pool-villa: the pool villas in Pattaya city,
 * without Koh Larn. Facts come from each venue's own registered details.
 */
export const POPULAR_POOL_VILLAS_PATH = "/pool-villa";

export const POPULAR_POOL_VILLAS = {
  title: "파타야 풀빌라, 한국인에게 가장 인기 있는 업체",
  description:
    "파타야 시내에서 한국인 여행자가 많이 찾는 풀빌라를 모았습니다. 위치, 침실 수, 한국어 응대, 한식당 거리까지 비교하고 우리 일행에 맞는 독채를 골라 보세요.",
  intro:
    "파타야 풀빌라는 사진만 보면 다 비슷해 보입니다. 하지만 실제로 묵을 때의 차이는 다른 데서 납니다. 말이 통하는지, 밥 먹을 곳이 가까운지, 밤에 숙소로 돌아오기 편한지.\n\n그래서 한국인 여행자가 많이 찾는 시내 독채 풀빌라만 모아 그 기준으로 비교했습니다. 배를 타고 들어가야 하는 코란섬 숙소는 뺐고, 소개 순서는 순위가 아닙니다.",
};

export interface VillaNote {
  slug: string;
  /** Short name for the comparison table. */
  shortName: string;
  bestFor: string;
  size: string;
  korean: string;
  feature: string;
  body: string;
}

/** Shown in this order. A villa without a note falls back to its tagline. */
export const VILLA_NOTES: VillaNote[] = [
  {
    slug: "davinci-pool-villa-pattaya",
    shortName: "다빈치",
    bestFor: "골프 단체, 부모님과 함께",
    size: "문의",
    korean: "한국어 직원 상주",
    feature: "단지 안 한식당·사우나",
    body: "단지 안에서 대부분 해결되는 곳입니다. 한식당과 조식 라운지, 사우나, 피트니스가 모두 단지 안에 있고 한국어를 하는 직원이 상주합니다. 방마다 욕실이 따로 있어서, 아침 일찍 함께 나가야 하는 골프 일행이 씻는 순서를 기다리지 않아도 됩니다.",
  },
  {
    slug: "top-pool-villa-pattaya",
    shortName: "탑",
    bestFor: "시내에서 놀고 싶은 일행",
    size: "침실 4개",
    korean: "단지 안 한식당",
    feature: "센트럴 파타야 위치",
    body: "소개하는 곳 중 유일하게 센트럴 파타야에 있습니다. 싸이쌈 근처라 저녁에 나갔다가 돌아오기 편합니다. 2층 구조에 침실이 4개이고, 단지 안에 한식당이 있으며 한식 배달도 24시간 됩니다. 수영장 깊이는 150cm라 아이와 함께라면 미리 알아 두세요.",
  },
  {
    slug: "the-grace-pool-villa-pattaya",
    shortName: "더 그레이스",
    bestFor: "8~10명 대가족, 모임",
    size: "침실 4~5개, 최대 10명",
    korean: "예약할 때 확인",
    feature: "따뜻한 해수 수영장",
    body: "인원이 많다면 먼저 볼 만한 곳입니다. 침실이 4~5개로 최대 10명까지 묵을 수 있고, 8인용 식탁이 있어 다 같이 앉아 밥을 먹을 수 있습니다. 수영장은 따뜻한 해수풀이고, 1층 큰 방에는 대형 욕조가 있습니다.",
  },
  {
    slug: "infinity-pool-villa-pattaya",
    shortName: "인피니티",
    bestFor: "남자 4명 여행, 가족",
    size: "침실 4개",
    korean: "예약할 때 확인",
    feature: "노래방 기기, 보안 요원",
    body: "네 명이 방을 하나씩 쓰기 좋은 침실 4개짜리 독채입니다. 거실에 노래방 기기가 있어 저녁에 나가지 않아도 놀 수 있고, 주방에는 인덕션과 전자레인지, 큰 냉장고가 있습니다. 보안 요원이 상주합니다.",
  },
  {
    slug: "amazing-pool-villa-pattaya",
    shortName: "어메이징",
    bestFor: "가족, 사진 남기고 싶은 일행",
    size: "문의",
    korean: "한국인이 직접 관리",
    feature: "한옥 느낌 외관, 정자",
    body: "태국에서 만나는 한옥 느낌의 풀빌라입니다. 한국인이 직접 관리하고, 담장이 높아 밖에서 잘 들여다보이지 않습니다. 넓은 수영장 옆에 정자가 있어 물놀이하다 쉬기 좋고, 터미널21과 북부 한식당들이 가깝습니다.",
  },
  {
    slug: "manhattan-pool-villa-pattaya",
    shortName: "맨하탄",
    bestFor: "한낮에도 수영하고 싶은 일행",
    size: "문의",
    korean: "한국인 운영",
    feature: "그늘막 있는 수영장",
    body: "수영장에 그늘막이 있습니다. 파타야 한낮 햇볕이 꽤 뜨거워서 낮에 수영할 생각이라면 반가운 부분입니다. 한국인이 운영하고 매일 청소해 주며, 북부 큰길과 편의점, 한식당이 가까워 이동하기도 쉽습니다.",
  },
  {
    slug: "flex-pool-villa-pattaya",
    shortName: "플렉스",
    bestFor: "파타야가 처음인 일행",
    size: "2층 독채, 침실 수 문의",
    korean: "한국어 되는 직원",
    feature: "맞은편 한식당·사우나",
    body: "길만 건너면 한식당과 사우나, 편의점이 있습니다. 파타야가 처음이라 밥이나 장보기가 걱정된다면 편한 위치입니다. 새로 지은 느낌의 깔끔한 2층 독채이고 조식이 있으며, 한국어로 이야기할 수 있는 직원이 있습니다.",
  },
  {
    slug: "the-ville-jomtien-pool-villa",
    shortName: "더 빌 좀티엔",
    bestFor: "조용한 동네를 찾는 가족, 친구 모임",
    size: "침실 3~5개",
    korean: "예약할 때 확인",
    feature: "당구대, 노래방, 바비큐",
    body: "소개하는 곳 중 유일하게 좀티엔에 있습니다. 침실 3개부터 5개까지 있어 인원에 맞춰 고르기 좋습니다. 당구대와 노래방, 바비큐 시설이 있어 숙소에서 보내는 시간이 많은 일행에게 맞고, 좀티엔 야시장도 가깝습니다.",
  },
];

export const VILLA_CHECKLIST: { title: string; body: string }[] = [
  {
    title: "요금은 날짜와 인원을 정하고 물어보세요",
    body: "풀빌라는 정해진 가격이 없습니다. 같은 집도 요일과 시기, 인원에 따라 달라집니다. 체크인과 체크아웃 날짜, 인원을 함께 알려 주시면 정확한 금액을 안내받을 수 있습니다.",
  },
  {
    title: "침실 수와 욕실 수를 따로 확인하세요",
    body: "침실이 4개여도 욕실 수는 집마다 다릅니다. 부부나 어른이 섞인 일행이라면 방마다 욕실이 있는지 먼저 물어보는 편이 좋습니다.",
  },
  {
    title: "추가 비용과 보증금을 미리 물어보세요",
    body: "인원 추가, 바비큐, 보증금, 공항 픽업은 업체마다 조건이 다릅니다. 예약을 확정하기 전에 포함된 것과 따로 내는 것을 나눠서 받아 두면 현지에서 당황할 일이 없습니다.",
  },
  {
    title: "밤에 놀 계획이라면 소음 규정도 확인하세요",
    body: "노래방 기기가 있어도 밤늦게는 소리를 줄여야 하는 곳이 있을 수 있습니다. 몇 시까지 괜찮은지 물어보세요.",
  },
];
