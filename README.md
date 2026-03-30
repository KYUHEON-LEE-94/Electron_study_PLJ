# 📝 Quick Memo App (Next.js + Electron)

Next.js 15와 Electron을 결합하여 구축한 **데스크톱 전용 미니멀 메모 앱**입니다. 
웹 기술(React)의 유연함과 데스크톱 앱의 강력한 시스템 제어 기능을 결합했습니다.

---

## ✨ 주요 특징 (Key Features)

* **Frameless UI**: 윈도우 표준 프레임을 제거하고 커스텀 타이틀바를 구현하여 모던한 룩앤필 제공.
* **Intelligent Drag & Control**: 상단바 드래그를 통한 창 이동 및 커스텀 닫기(✕), 최소화(⎯) 버튼 구현.
* **Auto Persistence**: `localStorage` 지연 초기화(Lazy Initialization)를 통한 데이터 자동 저장 및 성능 최적화.
* **Modern Styling**: Tailwind CSS와 Glassmorphism(반투명 효과)을 적용한 스타일리시한 인터페이스.

## 🛠 테크 스택 (Tech Stack)

| 구분 | 기술 |
| :--- | :--- |
| **Framework** | Next.js 15 (App Router) |
| **Runtime** | Electron |
| **Styling** | Tailwind CSS (Glassmorphism) |
| **Build Tool** | electron-builder, Next.js Static Export |
| **IPC** | ContextBridge & Preload Script |

---

## 🚀 실행 및 빌드 방법 (How to Run)

### 1. 의존성 설치
```bash
npm install
```
### 2. 개발 모드 실행
두 개의 터미널을 사용하여 실행합니다.

* 터미널 1 (Next.js 서버): npm run dev
* 터미널 2 (Electron 실행): npm run electron

### 3. 설치 파일 생성 (.exe)
```bash
npm run dist
```

* 빌드 결과물은 /dist 폴더 내에 생성됩니다.
