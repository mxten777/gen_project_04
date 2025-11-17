# MES WorkFlow Hub

## 프로젝트 개요

MES(Manufacturing Execution System) WorkFlow Hub는 제조 현장의 작업지시, 설비관리, 재고관리, 프로젝트 관리를 통합하는 프리미엄 웹 애플리케이션입니다. React 19, TypeScript, Vite, TailwindCSS, Recharts, React Router 등 최신 프론트엔드 기술을 활용하여 실시간 모니터링과 모바일 친화적 UI를 제공합니다.

## 주요 기능
- **대시보드**: KPI 카드, 실시간 알림, 현장 사진/동영상 갤러리, AI 예측/분석, 작업자 위치/상태, 안전/보호구 관리, 현장 지도, 실시간 채팅/피드백
- **작업지시 관리**: 작업지시 생성, 상태 변경, 사진 첨부, 담당자 지정, 진행률 표시
- **설비관리**: 설비 실시간 모니터링, 이상 알림, 보수 기록, 센서 데이터 시각화
- **재고관리**: 입출고 관리, 안전재고 경보, AI 기반 재고 예측, 트랜잭션 이력
- **프로젝트 관리**: 칸반 보드, 작업자별 필터, 진행률/지연 강조, 일정 관리

## 폴더 구조
```
src/
├── App.tsx           # 메인 대시보드 및 라우팅
└── modules/
    ├── WorkOrders.tsx  # 작업지시 관리
    ├── Machines.tsx    # 설비관리
    ├── Inventory.tsx   # 재고관리
    └── Projects.tsx    # 프로젝트 관리
```

## 설치 및 실행
1. 의존성 설치
   ```
   npm install
   ```
2. 개발 서버 실행
   ```
   npm run dev
   ```
3. 브라우저에서 접속
   - [http://localhost:5183/](http://localhost:5183/)

## 사용 기술
- React 19
- TypeScript
- Vite
- TailwindCSS
- React Router
- Recharts

## 확장/커스터마이징
- 각 모듈(`src/modules/`)을 개별적으로 확장 가능
- UI/기능 추가 시 TailwindCSS 및 React 컴포넌트 활용
- 데이터 연동 및 API 통합 가능

## 문의 및 기여
- 개선/기능 추가 요청은 이슈로 등록해주세요.
- Pull Request 환영합니다.

---
최신 MES 현장관리의 모든 기능을 한 곳에서 경험하세요!
