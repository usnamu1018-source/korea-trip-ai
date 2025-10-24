import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(req, res) {
  try {
    const { region, keyword } = req.body;

    const prompt = `
당신은 완벽한 여행 플래너입니다. "${region}" 지역에서 "${keyword}" 키워드를 중심으로 하루 여행 일정을 JSON 형식으로 만들어 주세요.
실제로 존재하는 장소, 음식점, 카페, 명소, 체험 공간 등을 사용해야 합니다.
각 장소의 이름, 간단한 설명을 포함하세요.
고객이 10점 만점에 100점을 줄 만큼 완벽한 여행을 계획해주세요.
~합시다. 혹은 ~하면 어떨까요? 이런 식으로 문장 끝을 마무리해주세요.
다음 형식을 반드시 지켜주세요:

[
  {"time": "09:00", "activity": "활동 설명"},
  {"time": "11:00", "activity": "활동 설명"},
  {"time": "13:00", "activity": "활동 설명"}
  {"time": "18:00", "activity": "활동 설명"}
  {"time": "20:00", "activity": "활동 설명"}
]

이때, 각 활동은 오전부터 저녁까지의 순서로 다양하게 구성해주세요.
`;

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

    let text = completion.choices[0].message.content.trim();
    text = text.replace(/```json|```/g, "").trim();

    let plan;
    try {
      plan = JSON.parse(text);
    } catch {
      console.error("JSON parse 실패:", text);
      return res.status(200).json([]);
    }

    // ✅ 활동 내용에 따라 이모티콘 자동 추가
    const getEmoji = (activity) => {
      const lower = activity.toLowerCase();
      if (lower.includes("점심")) return "🍱";
      if (lower.includes("아침") || lower.includes("브런치")) return "🍳";
      if (lower.includes("저녁") || lower.includes("야식")) return "🍛";
      if (lower.includes("디저트") || lower.includes("케이크") || lower.includes("베이커리")) return "🧁";
      if (lower.includes("전통차") || lower.includes("찻집")) return "🍵";
      if (lower.includes("식사") || lower.includes("밥") || lower.includes("맛집")) return "🍜";
      if (lower.includes("카페") || lower.includes("커피")) return "☕";
      if (lower.includes("공원") || lower.includes("산책") || lower.includes("자연")) return "🌿";
      if (lower.includes("박물관") || lower.includes("전시")) return "🏛️";
      if (lower.includes("시장") || lower.includes("쇼핑")) return "🛍️";
      if (lower.includes("바다") || lower.includes("해변") || lower.includes("해수욕장")) return "🌊";
      if (lower.includes("산") || lower.includes("등산") || lower.includes("트래킹")) return "⛰️";
      if (lower.includes("축제") || lower.includes("공연") || lower.includes("음악")) return "🎶";
      if (lower.includes("놀이공원") || lower.includes("테마파크")) return "🎢";
      if (lower.includes("사진") || lower.includes("전망대")) return "📸";
      if (lower.includes("서핑")) return "🏄‍♂️";
      if (lower.includes("드라이브") || lower.includes("렌터카") || lower.includes("자동차")) return "🚗";
      if (lower.includes("영화")) return "🎬";
      if (lower.includes("정원") || lower.includes("꽃")) return "🌸";
      if (lower.includes("계곡")) return "💧";
      if (lower.includes("캠핑")) return "🏕️";
      if (lower.includes("체크인") || lower.includes("휴식")) return "🛌";
      if (lower.includes("비행기")) return "✈️";
      if (lower.includes("호텔") || lower.includes("숙소")) return "🏨";
      if (lower.includes("데이트") || lower.includes("연인")) return "💑";
      if (lower.includes("온천") || lower.includes("스파")) return "♨️";
      if (lower.includes("야경")) return "🌃";
      if (lower.includes("자전거")) return "🚴‍♀️";
      return "📍"; // 기본 아이콘
    };

    const planWithEmojis = plan.map((item) => ({
      ...item,
      emoji: getEmoji(item.activity),
    }));

    return res.status(200).json(planWithEmojis);
  } catch (error) {
    console.error("Error generating plan:", error);
    return res.status(500).json({ error: "Failed to generate plan" });
  }
}
