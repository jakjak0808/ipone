const express = require('express');
const path = require('path');
const fs = require('fs');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');
const helmet = require('helmet');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const cors = require('cors');
const expressLayouts = require('express-ejs-layouts');

const app = express();
const PORT = process.env.PORT || 3000;

// 미들웨어 설정
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:"],
      scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
      connectSrc: ["'self'"]
    }
  }
}));

app.use(compression());
app.use(cors());
app.use(morgan('combined'));

// Rate limiting - 더 관대하게 설정
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15분
  max: 1000, // IP당 최대 요청 수를 1000으로 증가
  message: '너무 많은 요청이 발생했습니다. 잠시 후 다시 시도해주세요.',
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true, // 성공한 요청은 카운트하지 않음
  skipFailedRequests: false
});
app.use(limiter);

// Body parser
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

// View engine 설정
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(expressLayouts);
app.set('layout', 'layout');
app.set('layout extractScripts', true);
app.set('layout extractStyles', true);

// 정적 파일 제공 (라우터보다 먼저 설정)
app.use('/static', express.static(path.join(__dirname, 'static')));
app.use('/resources', express.static(path.join(__dirname, 'resources')));

// 메인페이지 (index.html) 서빙
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 통신사별 페이지 (000.html) 서빙
app.get('/000', (req, res) => {
    res.sendFile(path.join(__dirname, '000.html'));
});

// 통신사별 페이지 (000.html) - 루트 경로로도 접근 가능
app.get('/category/001', (req, res) => {
    res.sendFile(path.join(__dirname, '000.html'));
});

// 리뷰 페이지 (rview-99239_pqrdxqqt.html) 서빙
app.get('/rview-99239_pqrdxqqt', (req, res) => {
    res.sendFile(path.join(__dirname, 'rview-99239_pqrdxqqt.html'));
});

// 리뷰 페이지 (rview-99239_pqrdxqqt.html) - .html 확장자로도 접근 가능
app.get('/rview-99239_pqrdxqqt.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'rview-99239_pqrdxqqt.html'));
});

// ===== 헤더 메뉴 페이지 라우트 =====

// 통신사별 페이지들
app.get('/001', (req, res) => {
    res.sendFile(path.join(__dirname, '001.html'));
});
app.get('/002', (req, res) => {
    res.sendFile(path.join(__dirname, '002.html'));
});
app.get('/003', (req, res) => {
    res.sendFile(path.join(__dirname, '003.html'));
});
app.get('/004', (req, res) => {
    res.sendFile(path.join(__dirname, '004.html'));
});

// ===== 카테고리 페이지 라우트 =====
// /category/001, /category/002 등의 경로 지원
app.get('/category/:id', (req, res) => {
    const categoryId = req.params.id;
    const filePath = path.join(__dirname, `${categoryId}.html`);
    
    // 파일이 존재하는지 확인
    if (fs.existsSync(filePath)) {
        // HTML 파일을 읽어서 상대 경로를 절대 경로로 변환
        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) {
                res.status(500).send('파일을 읽을 수 없습니다.');
                return;
            }
            
            // 상대 경로를 절대 경로로 변환
            let modifiedData = data;
            
            // href="static/ -> href="/static/
            modifiedData = modifiedData.replace(/href="static\//g, 'href="/static/');
            // src="static/ -> src="/static/
            modifiedData = modifiedData.replace(/src="static\//g, 'src="/static/');
            // href="../static/ -> href="/static/
            modifiedData = modifiedData.replace(/href="\.\.\/static\//g, 'href="/static/');
            // src="../static/ -> src="/static/
            modifiedData = modifiedData.replace(/src="\.\.\/static\//g, 'src="/static/');
            
            // 디버깅을 위한 로그 추가
            console.log('HTML 경로 변환 완료');
            console.log('원본 static 경로 수:', (data.match(/static\//g) || []).length);
            console.log('변환된 static 경로 수:', (modifiedData.match(/\/static\//g) || []).length);
            
            res.setHeader('Content-Type', 'text/html');
            res.send(modifiedData);
        });
    } else {
        // 파일이 없으면 404 에러
        res.status(404).send('페이지를 찾을 수 없습니다.');
    }
});

// /category/001?manu=S 같은 쿼리 파라미터가 있는 경우도 지원
app.get('/category/:id/:subcategory', (req, res) => {
    const categoryId = req.params.id;
    const subcategory = req.params.subcategory;
    const filePath = path.join(__dirname, `${categoryId}.html`);
    
    // 파일이 존재하는지 확인
    if (fs.existsSync(filePath)) {
        res.sendFile(filePath);
    } else {
        // 파일이 없으면 404 에러
        res.status(404).send('페이지를 찾을 수 없습니다.');
    }
});

// 제조사별 페이지들
app.get('/manufact', (req, res) => {
    res.sendFile(path.join(__dirname, 'manufact.html'));
});
app.get('/manufact-S', (req, res) => {
    res.sendFile(path.join(__dirname, 'manufact-S.html'));
});
app.get('/manufact-AP', (req, res) => {
    res.sendFile(path.join(__dirname, 'manufact-AP.html'));
});
app.get('/manufact-L', (req, res) => {
    res.sendFile(path.join(__dirname, 'manufact-L.html'));
});
app.get('/manufact-HW', (req, res) => {
    res.sendFile(path.join(__dirname, 'manufact-HW.html'));
});
app.get('/manufact-EC', (req, res) => {
    res.sendFile(path.join(__dirname, 'manufact-EC.html'));
});

// 사전예약 Zone
app.get('/list', (req, res) => {
    res.sendFile(path.join(__dirname, 'list.html'));
});

// 블로그ㆍM튜브
app.get('/main', (req, res) => {
    res.sendFile(path.join(__dirname, 'main.html'));
});

// 기획전
app.get('/projectview', (req, res) => {
    res.sendFile(path.join(__dirname, 'projectview.html'));
});

// 이벤트
app.get('/list-event', (req, res) => {
    res.sendFile(path.join(__dirname, 'list-event.html'));
});

// 구매후기
app.get('/list-review', (req, res) => {
    res.sendFile(path.join(__dirname, 'list-review.html'));
});

// 로그인
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
});

// 이용안내
app.get('/buymethod', (req, res) => {
    res.sendFile(path.join(__dirname, 'buymethod.html'));
});

// 공지사항
app.get('/list-notice', (req, res) => {
    res.sendFile(path.join(__dirname, 'list-notice.html'));
});

// 자주묻는 질문
app.get('/list-faq', (req, res) => {
    res.sendFile(path.join(__dirname, 'list-faq.html'));
});

// 이벤트 당첨 확인
app.get('/list-lottery', (req, res) => {
    res.sendFile(path.join(__dirname, 'list-lottery.html'));
});

// 종료된 이벤트
app.get('/list-event_N', (req, res) => {
    res.sendFile(path.join(__dirname, 'list-event_N.html'));
});

// ===== 검색 결과 페이지 라우트 =====

// 아이폰 검색 결과 페이지들
app.get('/search-IP16_128G', (req, res) => {
    res.sendFile(path.join(__dirname, 'search-IP16_128G.html'));
});
app.get('/search-IP16P_256G', (req, res) => {
    res.sendFile(path.join(__dirname, 'search-IP16P_256G.html'));
});
app.get('/search-IP16PM_512G', (req, res) => {
    res.sendFile(path.join(__dirname, 'search-IP16PM_512G.html'));
});
app.get('/search-IP16PL_128G', (req, res) => {
    res.sendFile(path.join(__dirname, 'search-IP16PL_128G.html'));
});
app.get('/search-IP14_128G', (req, res) => {
    res.sendFile(path.join(__dirname, 'search-IP14_128G.html'));
});

// 갤럭시 검색 결과 페이지들
app.get('/search-SM-F741N_256G', (req, res) => {
    res.sendFile(path.join(__dirname, 'search-SM-F741N_256G.html'));
});
app.get('/search-SM-F956N_256G', (req, res) => {
    res.sendFile(path.join(__dirname, 'search-SM-F956N_256G.html'));
});
app.get('/search-SM-F956N_512G', (req, res) => {
    res.sendFile(path.join(__dirname, 'search-SM-F956N_512G.html'));
});

// ===== 리뷰 페이지 라우트 =====

// 리뷰 페이지들
app.get('/rview-101315_eshsrfll', (req, res) => {
    res.sendFile(path.join(__dirname, 'rview-101315_eshsrfll.html'));
});
app.get('/rview-101315_ikllkows', (req, res) => {
    res.sendFile(path.join(__dirname, 'rview-101315_ikllkows.html'));
});
app.get('/rview-97220_pqrdxqt', (req, res) => {
    res.sendFile(path.join(__dirname, 'rview-97220_pqrdxqt.html'));
});
app.get('/rview-97220_viszoaow', (req, res) => {
    res.sendFile(path.join(__dirname, 'rview-97220_viszoaow.html'));
});

// ===== .html 확장자로도 접근 가능하도록 =====

// 통신사별 페이지들 (.html 확장자)
app.get('/001.html', (req, res) => {
    res.sendFile(path.join(__dirname, '001.html'));
});
app.get('/002.html', (req, res) => {
    res.sendFile(path.join(__dirname, '002.html'));
});
app.get('/003.html', (req, res) => {
    res.sendFile(path.join(__dirname, '003.html'));
});
app.get('/004.html', (req, res) => {
    res.sendFile(path.join(__dirname, '004.html'));
});

// EJS 라우터를 사용하여 깔끔한 URL 제공
// HTML 파일 직접 서빙은 제거하고 EJS 라우터로 대체

// 라우터 설정
const indexRouter = require('./routes/index');
const mainRouter = require('./routes/main');
const searchRouter = require('./routes/search');
const listRouter = require('./routes/list');
const loginRouter = require('./routes/login');

app.use('/api', indexRouter);
app.use('/main', mainRouter);
app.use('/search', searchRouter);
app.use('/list', listRouter);
app.use('/login', loginRouter);

// 404 에러 핸들러
app.use((req, res, next) => {
  res.status(404).render('404', {
    title: '페이지를 찾을 수 없습니다',
    description: '요청하신 페이지가 존재하지 않습니다.'
  });
});

// 에러 핸들러
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('error', {
    title: '서버 오류',
    description: '서버에서 오류가 발생했습니다. 잠시 후 다시 시도해주세요.'
  });
});

// 서버 시작
app.listen(PORT, () => {
  console.log(`서버가 포트 ${PORT}에서 실행 중입니다.`);
  console.log(`http://localhost:${PORT}`);
});

module.exports = app;
