import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import WorkOrders from "./modules/WorkOrders";
import Machines from "./modules/Machines";
import Inventory from "./modules/Inventory";
import Projects from "./modules/Projects";

function Dashboard() {
  
  // 예시 KPI 데이터
  const kpis = [
    { title: "오늘 작업지시", value: 7, icon: "📝", color: "bg-blue-500", trend: "+2", status: "상승" },
    { title: "설비 경보", value: 1, icon: "🔔", color: "bg-red-500", trend: "-1", status: "감소" },
    { title: "재고 부족 품목", value: 3, icon: "📦", color: "bg-yellow-500", trend: "+1", status: "위험" },
    { title: "지연 프로젝트", value: 2, icon: "⏰", color: "bg-purple-500", trend: "+1", status: "지연" },
  ];

  // 모듈 메뉴 카드
  const modules = [
    { title: "작업지시/보고", desc: "모바일 작업지시, 현장보고, 사진첨부, 상태변경", icon: "📋", link: "/workorders", color: "bg-blue-100" },
    { title: "설비관리", desc: "설비 실시간 모니터링, 이상 알림, 보수 기록", icon: "🛠️", link: "/machines", color: "bg-red-100" },
    { title: "재고관리", desc: "입출고, 안전재고, AI 예측, 차트", icon: "📦", link: "/inventory", color: "bg-green-100" },
    { title: "프로젝트", desc: "칸반, 진행률, 작업자별 필터, 지연 강조", icon: "🗂️", link: "/projects", color: "bg-purple-100" },
  ];

  // 통합 현황 예시 알림 데이터
  const alerts = [
    { type: "설비 경보", message: "프레스기 1호 온도 임계 초과!", time: "09:00", level: "danger" },
    { type: "재고 부족", message: "너트 재고 안전재고 미달", time: "08:30", level: "warning" },
    { type: "프로젝트 지연", message: "기획서 작성 지연 중", time: "08:00", level: "delay" },
  ];
  
  const changes = [
    { module: "작업지시", desc: "라인1 점검 완료", time: "07:50" },
    { module: "설비관리", desc: "프레스기 1호 온도 경보", time: "09:00" },
    { module: "재고관리", desc: "볼트 20EA 입고", time: "07:30" },
  ];

  // 작업자 데이터
  const workers = [
    { name: "홍길동", role: "관리자", location: "1공장", status: "활동중", avatar: "https://randomuser.me/api/portraits/men/32.jpg", lastActivity: "07:50", safety: { helmet: true, shoes: true, gloves: true } },
    { name: "김철수", role: "작업자", location: "재고창고", status: "이동중", avatar: "https://randomuser.me/api/portraits/men/33.jpg", lastActivity: "07:30", safety: { helmet: true, shoes: false, gloves: true } },
    { name: "이영희", role: "작업자", location: "현장", status: "대기", avatar: "https://randomuser.me/api/portraits/women/44.jpg", lastActivity: "08:30", safety: { helmet: true, shoes: true, gloves: false } },
    { name: "박미정", role: "작업자", location: "프로젝트 현장", status: "작업중", avatar: "https://randomuser.me/api/portraits/women/45.jpg", lastActivity: "08:00", safety: { helmet: true, shoes: true, gloves: true } }
  ];

  // AI 예측 데이터
  const aiPredictions = {
    workload: [{ day: "월", value: 5 }, { day: "화", value: 7 }, { day: "수", value: 8 }, { day: "목", value: 6 }, { day: "금", value: 9 }],
    equipment: [{ day: "월", value: 0 }, { day: "화", value: 1 }, { day: "수", value: 2 }, { day: "목", value: 1 }, { day: "금", value: 3 }],
    inventory: [{ week: "1주", stock: 120 }, { week: "2주", stock: 100 }, { week: "3주", stock: 80 }, { week: "4주", stock: 60 }],
    projects: [{ week: "1주", delay: 0 }, { week: "2주", delay: 1 }, { week: "3주", delay: 2 }, { week: "4주", delay: 2 }]
  };

  // 현장 이슈/응급상황 데이터
  const emergencyIssues = [
    { id: 1, type: "화재 위험", location: "1공장 A라인", severity: "높음", time: "08:45", status: "처리중" },
    { id: 2, type: "안전사고 위험", location: "재고창고", severity: "중간", time: "08:30", status: "대기" },
    { id: 3, type: "설비 고장", location: "프레스기 2호", severity: "높음", time: "09:15", status: "신고" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-gray-500 to-blue-400 p-0">
      <header className="bg-gradient-to-r from-blue-700 via-gray-600 to-blue-500 text-white p-4 shadow-2xl flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-3xl">🏭</span>
          <div>
            <div className="text-xl font-bold">MES WorkFlow Hub</div>
            <div className="text-sm text-blue-200">Manufacturing Execution System</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-lg text-blue-100">홍길동(관리자)</span>
          <button className="relative">
            <span className="text-2xl text-blue-200">🔔</span>
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2 py-0.5 font-bold">3</span>
          </button>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* 통합 현황 알림/이벤트 영역 */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-3 border-l-8 border-blue-400">
            <div className="font-bold text-blue-700 text-lg mb-2 flex items-center gap-2"><span>🔔</span> 주요 알림</div>
            {alerts.map((a, i) => (
              <div key={i} className={`flex items-center gap-2 text-sm font-semibold ${a.level === "danger" ? "text-red-600" : a.level === "warning" ? "text-yellow-600" : "text-purple-600"}`}>
                <span>{a.type}</span>
                <span className="bg-gray-100 px-2 py-1 rounded">{a.message}</span>
                <span className="ml-auto text-xs text-gray-400">{a.time}</span>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-3 border-l-8 border-green-400">
            <div className="font-bold text-green-700 text-lg mb-2 flex items-center gap-2"><span>📈</span> 미달/지연/긴급 건수</div>
            <div className="flex flex-col gap-2 text-sm font-semibold">
              <span className="flex items-center gap-2 text-red-600">🔴 설비 경보 <span className="bg-red-100 px-2 py-1 rounded">1건</span></span>
              <span className="flex items-center gap-2 text-yellow-600">🟡 재고 미달 <span className="bg-yellow-100 px-2 py-1 rounded">1건</span></span>
              <span className="flex items-center gap-2 text-purple-600">🟣 프로젝트 지연 <span className="bg-purple-100 px-2 py-1 rounded">1건</span></span>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-3 border-l-8 border-gray-400">
            <div className="font-bold text-gray-700 text-lg mb-2 flex items-center gap-2"><span>🕒</span> 최근 변경사항</div>
            {changes.map((c, i) => (
              <div key={i} className="flex items-center gap-2 text-sm font-semibold text-gray-600">
                <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">{c.module}</span>
                <span>{c.desc}</span>
                <span className="ml-auto text-xs text-gray-400">{c.time}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* 기존 KPI 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {kpis.map((kpi, i) => (
            <div key={i} className={`rounded-2xl shadow-xl p-6 flex flex-col items-center justify-center ${kpi.color} text-white relative overflow-hidden animate-fade-in`}>
              <span className="text-4xl mb-2 drop-shadow-lg">{kpi.icon}</span>
              <div className="text-lg font-bold mb-1">{kpi.title}</div>
              <div className="text-5xl font-extrabold mb-2">{kpi.value}</div>
              <div className="flex items-center gap-2 text-xs">
                <span className={kpi.trend.startsWith("+") ? "text-green-200" : "text-red-200"}>{kpi.trend}</span>
                <span className="bg-white bg-opacity-20 px-2 py-1 rounded-full font-bold">{kpi.status}</span>
              </div>
              <div className="absolute bottom-2 right-2 opacity-20 text-7xl">{kpi.icon}</div>
            </div>
          ))}
        </div>

        {/* 현장 사진/동영상 갤러리 */}
        <div className="mb-12">
          <div className="bg-gradient-to-r from-blue-100 via-green-100 to-gray-50 rounded-2xl shadow-xl p-8 flex flex-col items-center justify-center border-l-8 border-blue-400 mb-8">
            <div className="text-2xl font-bold text-blue-700 mb-2 flex items-center gap-2"><span>🌟</span> 오늘의 현장 슬로건</div>
            <div className="text-lg text-gray-700 mb-4 text-center">"현장은 실시간으로, 업무는 자동으로."</div>
            <div className="text-base text-green-700 font-semibold mb-2">"작은 개선이 큰 변화를 만듭니다."</div>
            <div className="text-sm text-gray-500">오늘의 명언: "성공은 준비와 기회의 만남이다."</div>
          </div>
          
          <div className="font-bold text-lg mb-4 text-blue-700 flex items-center gap-2"><span>🖼️</span> 최근 현장 사진/동영상 갤러리</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div className="rounded-xl overflow-hidden shadow-lg bg-white flex flex-col items-center p-2">
              <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=facearea&w=256&q=80" alt="작업사진" className="w-full h-32 object-cover rounded mb-2" />
              <div className="text-xs text-gray-500">작업지시: 라인1 점검</div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg bg-white flex flex-col items-center p-2">
              <img src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=256&q=80" alt="설비사진" className="w-full h-32 object-cover rounded mb-2" />
              <div className="text-xs text-gray-500">설비관리: 프레스기 1호</div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg bg-white flex flex-col items-center p-2">
              <img src="https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=256&q=80" alt="재고사진" className="w-full h-32 object-cover rounded mb-2" />
              <div className="text-xs text-gray-500">재고관리: 너트</div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-lg bg-white flex flex-col items-center p-2">
              <video src="https://www.w3schools.com/html/mov_bbb.mp4" controls className="w-full h-32 object-cover rounded mb-2" />
              <div className="text-xs text-gray-500">프로젝트: 설비 연동 테스트</div>
            </div>
          </div>
        </div>

        {/* 현장 이슈/응급상황 보드 */}
        <div className="mb-12">
          <div className="font-bold text-lg mb-4 text-red-700 flex items-center gap-2"><span>🚨</span> 현장 이슈/응급상황 보드</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {emergencyIssues.map(issue => (
              <div key={issue.id} className={`bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-3 border-l-4 ${issue.severity === "높음" ? "border-red-500" : issue.severity === "중간" ? "border-yellow-500" : "border-blue-500"}`}>
                <div className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-full ${issue.severity === "높음" ? "bg-red-500" : issue.severity === "중간" ? "bg-yellow-500" : "bg-blue-500"}`}></span>
                  <div className="font-bold text-lg text-gray-700">{issue.type}</div>
                  <span className={`ml-auto px-2 py-1 rounded text-xs font-bold ${issue.status === "처리중" ? "bg-blue-100 text-blue-700" : issue.status === "대기" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"}`}>{issue.status}</span>
                </div>
                <div className="text-sm text-gray-600">위치: {issue.location}</div>
                <div className="text-xs text-gray-500">신고시간: {issue.time}</div>
                <div className="flex gap-2 mt-2">
                  <button className="px-3 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600">긴급처리</button>
                  <button className="px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600">상세보기</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 실시간 작업자 위치/상태 */}
        <div className="mb-12">
          <div className="font-bold text-lg mb-4 text-blue-700 flex items-center gap-2"><span>👥</span> 실시간 작업자 위치/상태</div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {workers.map((worker, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-2 border-l-4 border-blue-400 items-center">
                <img src={worker.avatar} alt={worker.name} className="w-14 h-14 rounded-full border-2 border-blue-300 mb-2" />
                <div className="font-bold text-blue-700 text-base mb-1">{worker.name} ({worker.role})</div>
                <div className="text-xs text-gray-500 mb-1">위치: {worker.location}</div>
                <div className={`text-xs font-bold mb-1 ${worker.status === "활동중" ? "text-green-600" : worker.status === "이동중" ? "text-yellow-600" : worker.status === "작업중" ? "text-purple-600" : "text-blue-600"}`}>상태: {worker.status}</div>
                <div className="text-xs text-gray-400">최근 작업: {worker.lastActivity}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 안전/보호구 관리 현황 */}
        <div className="mb-12">
          <div className="font-bold text-lg mb-4 text-red-700 flex items-center gap-2"><span>🦺</span> 현장 안전/보호구 관리 현황</div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {workers.map((worker, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-2 border-l-4 border-blue-400 items-center">
                <img src={worker.avatar} alt={worker.name} className="w-14 h-14 rounded-full border-2 border-blue-300 mb-2" />
                <div className="font-bold text-blue-700 text-base mb-1">{worker.name} ({worker.role})</div>
                <div className="flex gap-2 mb-1">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-bold ${worker.safety.helmet ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    <span>🪖</span> 헬멧 {worker.safety.helmet ? "착용" : "미착용"}
                  </span>
                </div>
                <div className="flex gap-2 mb-1">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-bold ${worker.safety.shoes ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    <span>🥾</span> 안전화 {worker.safety.shoes ? "착용" : "미착용"}
                  </span>
                </div>
                <div className="flex gap-2 mb-1">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-bold ${worker.safety.gloves ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    <span>🧤</span> 장갑 {worker.safety.gloves ? "착용" : "미착용"}
                  </span>
                </div>
                <div className={`text-xs font-bold mb-1 ${worker.safety.helmet && worker.safety.shoes && worker.safety.gloves ? "text-blue-600" : "text-red-600"}`}>
                  최근 안전점검: {worker.safety.helmet && worker.safety.shoes && worker.safety.gloves ? "정상" : "이상"}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI 예측/분석 영역 */}
        <div className="mb-12">
          <div className="font-bold text-lg mb-4 text-purple-700 flex items-center gap-2"><span>🤖</span> AI 예측/분석</div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-2 border-l-4 border-blue-400">
              <div className="font-bold text-blue-700 text-base mb-2 flex items-center gap-2"><span>📝</span> 향후 작업량 예측</div>
              <ResponsiveContainer width="100%" height={80}>
                <LineChart data={aiPredictions.workload}>
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
              <div className="text-xs text-gray-500 mt-2">금주 작업량 증가 예측</div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-2 border-l-4 border-red-400">
              <div className="font-bold text-red-700 text-base mb-2 flex items-center gap-2"><span>🛠️</span> 설비 이상 예측</div>
              <ResponsiveContainer width="100%" height={80}>
                <LineChart data={aiPredictions.equipment}>
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#ef4444" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
              <div className="text-xs text-gray-500 mt-2">금주 설비 경보 증가 예측</div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-2 border-l-4 border-green-400">
              <div className="font-bold text-green-700 text-base mb-2 flex items-center gap-2"><span>📦</span> 재고 소진 예측</div>
              <ResponsiveContainer width="100%" height={80}>
                <LineChart data={aiPredictions.inventory}>
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="stock" stroke="#22c55e" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
              <div className="text-xs text-gray-500 mt-2">4주 후 재고 소진 위험</div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-2 border-l-4 border-purple-400">
              <div className="font-bold text-purple-700 text-base mb-2 flex items-center gap-2"><span>🗂️</span> 프로젝트 지연 위험</div>
              <ResponsiveContainer width="100%" height={80}>
                <LineChart data={aiPredictions.projects}>
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="delay" stroke="#a855f7" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
              <div className="text-xs text-gray-500 mt-2">지연 프로젝트 증가 예측</div>
            </div>
          </div>
        </div>

        {/* 현장 지도/위치 */}
        <div className="mb-12">
          <div className="font-bold text-lg mb-4 text-blue-700 flex items-center gap-2"><span>🗺️</span> 현장 지도/위치</div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-2 border-l-4 border-blue-400 items-center">
              <div className="font-bold text-blue-700 text-base mb-2 flex items-center gap-2"><span>🏭</span> 1공장</div>
              <img src="https://maps.googleapis.com/maps/api/staticmap?center=37.5665,126.9780&zoom=15&size=200x120&markers=color:blue%7C37.5665,126.9780" alt="공장지도" className="rounded-lg mb-2" />
              <div className="text-xs text-gray-500">서울 중구 을지로</div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-2 border-l-4 border-green-400 items-center">
              <div className="font-bold text-green-700 text-base mb-2 flex items-center gap-2"><span>📦</span> 재고창고</div>
              <img src="https://maps.googleapis.com/maps/api/staticmap?center=37.5700,126.9820&zoom=15&size=200x120&markers=color:green%7C37.5700,126.9820" alt="창고지도" className="rounded-lg mb-2" />
              <div className="text-xs text-gray-500">서울 종로구 창신동</div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-2 border-l-4 border-red-400 items-center">
              <div className="font-bold text-red-700 text-base mb-2 flex items-center gap-2"><span>🛠️</span> 현장</div>
              <img src="https://maps.googleapis.com/maps/api/staticmap?center=37.5650,126.9750&zoom=15&size=200x120&markers=color:red%7C37.5650,126.9750" alt="현장지도" className="rounded-lg mb-2" />
              <div className="text-xs text-gray-500">서울 중구 남대문로</div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-2 border-l-4 border-purple-400 items-center">
              <div className="font-bold text-purple-700 text-base mb-2 flex items-center gap-2"><span>🗂️</span> 프로젝트 현장</div>
              <img src="https://maps.googleapis.com/maps/api/staticmap?center=37.5630,126.9770&zoom=15&size=200x120&markers=color:purple%7C37.5630,126.9770" alt="프로젝트지도" className="rounded-lg mb-2" />
              <div className="text-xs text-gray-500">서울 중구 태평로</div>
            </div>
          </div>
        </div>

        {/* 실시간 채팅/피드백 영역 */}
        <div className="mb-12">
          <div className="font-bold text-lg mb-4 text-blue-700 flex items-center gap-2"><span>💬</span> 실시간 채팅/피드백</div>
          <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-4 border-l-4 border-blue-400 max-w-2xl mx-auto">
            <div className="flex flex-col gap-3 max-h-64 overflow-y-auto">
              <div className="flex items-center gap-2">
                <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="avatar" className="w-8 h-8 rounded-full border" />
                <div className="bg-blue-100 px-3 py-2 rounded-lg text-sm text-blue-700">라인1 점검 완료했습니다.</div>
                <span className="text-xs text-gray-400 ml-2">07:10</span>
              </div>
              <div className="flex items-center gap-2 justify-end">
                <div className="bg-green-100 px-3 py-2 rounded-lg text-sm text-green-700">확인했습니다. 수고하셨습니다!</div>
                <img src="https://randomuser.me/api/portraits/men/33.jpg" alt="avatar" className="w-8 h-8 rounded-full border" />
                <span className="text-xs text-gray-400 ml-2">07:12</span>
              </div>
              <div className="flex items-center gap-2">
                <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="avatar" className="w-8 h-8 rounded-full border" />
                <div className="bg-blue-100 px-3 py-2 rounded-lg text-sm text-blue-700">볼트 입고 수량 확인 필요.</div>
                <span className="text-xs text-gray-400 ml-2">07:20</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* 기존 모듈 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {modules.map((mod, i) => (
            <Link key={i} to={mod.link} className={`rounded-2xl shadow-xl p-8 flex flex-col items-center justify-center gap-3 hover:scale-105 transition cursor-pointer ${mod.color}`}> 
              <span className="text-5xl mb-2">{mod.icon}</span>
              <div className="text-xl font-bold text-gray-700">{mod.title}</div>
              <div className="text-sm text-gray-500 text-center">{mod.desc}</div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/workorders" element={<WorkOrders />} />
        <Route path="/machines" element={<Machines />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </Router>
  );
}

export default App;