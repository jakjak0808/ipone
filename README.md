# www.mnprice.com

스마트폰 가격 비교 및 사전예약 서비스 웹사이트

## 프로젝트 소개

이 프로젝트는 다양한 통신사와 제조사의 스마트폰 가격을 비교하고, 사전예약 서비스를 제공하는 웹사이트입니다.

## 주요 기능

- 통신사별 스마트폰 가격 비교
- 제조사별 스마트폰 정보 제공
- 사전예약 서비스
- 리뷰 및 구매후기
- 이벤트 및 기획전

## 기술 스택

- **Backend**: Node.js, Express.js
- **Frontend**: HTML, CSS, JavaScript
- **Template Engine**: EJS
- **Database**: 파일 기반 (HTML 파일들)

## 설치 및 실행

### 필수 요구사항
- Node.js (v14 이상)
- npm

### 설치
```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 서버 실행
npm start
```

### 서버 접속
- 개발 서버: http://localhost:3000
- 프로덕션 서버: http://localhost:3000

## 프로젝트 구조

```
www.mnprice.com/
├── app.js                 # 메인 서버 파일
├── package.json          # 프로젝트 설정 및 의존성
├── routes/               # 라우터 파일들
├── views/                # EJS 템플릿 파일들
├── static/               # 정적 파일들 (CSS, JS, 이미지)
├── resources/            # 리소스 파일들
└── *.html               # HTML 페이지들
```

## 주요 페이지

- `/` - 메인 페이지
- `/list` - 사전예약 목록
- `/main` - 블로그 및 M튜브
- `/projectview` - 기획전
- `/login` - 로그인
- `/001`, `/002`, `/003`, `/004` - 통신사별 페이지
- `/manufact*` - 제조사별 페이지

## 라이선스

이 프로젝트는 개인 학습 및 포트폴리오 목적으로 제작되었습니다.

## 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 등록해 주세요.


