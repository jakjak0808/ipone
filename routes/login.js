const express = require('express');
const router = express.Router();

// 로그인 페이지
router.get('/', (req, res) => {
  res.render('login', {
    title: '로그인 - 엠엔프라이스',
    description: '엠엔프라이스에 로그인하여 다양한 서비스를 이용하세요.',
    keywords: '로그인, 회원가입, 엠엔프라이스'
  });
});

// 로그인 페이지 (대체)
router.get('/login1', (req, res) => {
  res.render('login1', {
    title: '로그인 - 엠엔프라이스',
    description: '엠엔프라이스에 로그인하여 다양한 서비스를 이용하세요.',
    keywords: '로그인, 회원가입, 엠엔프라이스'
  });
});

// 내 정보 및 주문 내역
router.get('/myinfoorder', (req, res) => {
  res.render('login-myinfoorder', {
    title: '내 정보 및 주문 내역 - 엠엔프라이스',
    description: '내 정보를 확인하고 주문 내역을 관리하세요.',
    keywords: '내정보, 주문내역, 마이페이지, 엠엔프라이스'
  });
});

// 로그인 처리 (POST)
router.post('/', (req, res) => {
  const { username, password } = req.body;
  
  // 실제 로그인 로직은 여기에 구현
  // 예시: 간단한 검증
  if (username && password) {
    // 로그인 성공 시 세션 설정 등
    res.redirect('/');
  } else {
    res.render('login', {
      title: '로그인 - 엠엔프라이스',
      description: '엠엔프라이스에 로그인하여 다양한 서비스를 이용하세요.',
      keywords: '로그인, 회원가입, 엠엔프라이스',
      error: '아이디와 비밀번호를 입력해주세요.'
    });
  }
});

module.exports = router;


