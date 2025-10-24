// pages/index.js
import { useState } from "react";

export default function Home() {
  const [region, setRegion] = useState("");
  const [keyword, setKeyword] = useState("맛집");
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);

  const keywords = ["맛집탐방", "자연체험", "역사체험", "데이트", "가족여행", "우정여행", "힐링여행", "문화탐방"];

  const generatePlan = async () => {
    if (!region.trim()) {
      alert("여행할 지역을 입력해주세요!");
      return;
    }
    setLoading(true);
    setPlan(null);
    try {
      const res = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ region, keyword }),
      });
      const data = await res.json();
      setPlan(data);
    } catch (e) {
      alert("에러: " + e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "'Pretendard', sans-serif", background: "linear-gradient(135deg, #e0f7fa, #fce4ec)", minHeight: "100vh" }}>
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          background: "white",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ textAlign: "center", fontSize: "2rem", fontWeight: "bold", marginBottom: "20px" }}>
          🗺️ AI 여행 일정 생성기
        </h1>

        {/* ✅ 사용자 입력으로 지역 지정 */}
        <div style={{ marginBottom: "20px" }}>
          <label style={{ fontWeight: "bold" }}>여행할 지역을 입력하세요 🏖️</label>
          <input
            type="text"
            placeholder="예: 서울, 부산, 강릉..."
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "8px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "1rem",
            }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label style={{ fontWeight: "bold" }}>여행 키워드 선택 ✨</label>
          <select
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "8px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "1rem",
            }}
          >
            {keywords.map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
        </div>

        <button
          onClick={generatePlan}
          disabled={loading}
          style={{
            width: "100%",
            background: loading ? "#bbb" : "linear-gradient(135deg, #42a5f5, #7e57c2)",
            color: "white",
            padding: "15px",
            borderRadius: "10px",
            fontWeight: "bold",
            fontSize: "1.1rem",
            cursor: loading ? "not-allowed" : "pointer",
            transition: "0.3s",
            border: "none",
          }}
        >
          {loading ? "AI가 여행을 계획 중입니다..." : "✈️ AI로 일정 생성하기"}
        </button>

        <h2 style={{ marginTop: "30px", textAlign: "center" }}>📅 여행 일정</h2>

          {plan ? (
            Array.isArray(plan) ? (
              <div
                style={{
                  position: "relative",
                  marginLeft: "20px",
                  paddingLeft: "30px",
                  borderLeft: "3px solid #6366f1",
                }}
              >
                {plan.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      position: "relative",
                      marginBottom: "30px",
                      padding: "16px 20px",
                      background: "rgba(255,255,255,0.7)",
                      borderRadius: "14px",
                      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background =
                        "rgba(255,255,255,0.9)";
                      e.currentTarget.style.transform = "scale(1.03)";
                      e.currentTarget.style.boxShadow =
                        "0 6px 15px rgba(0,0,0,0.2)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background =
                        "rgba(255,255,255,0.7)";
                      e.currentTarget.style.transform = "scale(1)";
                      e.currentTarget.style.boxShadow =
                        "0 4px 10px rgba(0,0,0,0.1)";
                    }}
                  >
                    {/* ✅ 타임라인 점 */}
                    <div
                      style={{
                        position: "absolute",
                        left: "-37px",
                        top: "20px",
                        width: "16px",
                        height: "16px",
                        background: "#6366f1",
                        borderRadius: "50%",
                        boxShadow: "0 0 10px rgba(99,102,241,0.5)",
                      }}
                    ></div>

                    {/* ✅ 이모지 추가 부분 */}
                    <div
                      style={{
                        fontSize: "1.8rem",
                        marginBottom: "8px",
                        textAlign: "center",
                      }}
                    >
                      {item.emoji || "📍"}
                    </div>

                    <p
                      style={{
                        fontSize: "1.1rem",
                        fontWeight: "700",
                        color: "#1e3a8a",
                        marginBottom: "4px",
                        textAlign: "center",
                      }}
                    >
                      ⏰ {item.time}
                    </p>
                    <p
                      style={{
                        fontSize: "1.15rem",
                        color: "#374151",
                        lineHeight: "1.5",
                        textAlign: "center",
                      }}
                    >
                      {item.activity}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <pre
                style={{
                  background: "#f3f4f6",
                  padding: "12px",
                  borderRadius: "10px",
                  color: "#333",
                  textAlign: "left",
                }}
              >
                {plan}
              </pre>
            )
          ) : (
            <p style={{ textAlign: "center", color: "#555" }}>
              아직 일정이 없습니다.
            </p>
          )}
        </div>
      </div>
  );
}
