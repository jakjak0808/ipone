const express = require('express');
const router = express.Router();

// 공지사항 목록
router.get('/notice', (req, res) => {
  res.render('list-notice', {
    title: '공지사항 - 엠엔프라이스',
    description: '엠엔프라이스의 최신 공지사항을 확인하세요.',
    keywords: '공지사항, 안내, 엠엔프라이스'
  });
});

// FAQ 목록
router.get('/faq', (req, res) => {
  res.render('list-faq', {
    title: '자주 묻는 질문 - 엠엔프라이스',
    description: '엠엔프라이스 이용 시 자주 묻는 질문과 답변을 확인하세요.',
    keywords: 'FAQ, 자주묻는질문, 도움말, 엠엔프라이스'
  });
});

// 이벤트 목록
router.get('/event', (req, res) => {
  res.render('list-event', {
    title: '이벤트 - 엠엔프라이스',
    description: '엠엔프라이스의 진행 중인 이벤트와 혜택을 확인하세요.',
    keywords: '이벤트, 혜택, 할인, 엠엔프라이스'
  });
});

// 복권 이벤트 목록
router.get('/lottery', (req, res) => {
  res.render('list-lottery', {
    title: '복권 이벤트 - 엠엔프라이스',
    description: '엠엔프라이스의 복권 이벤트에 참여하고 특별한 혜택을 받으세요.',
    keywords: '복권, 이벤트, 혜택, 엠엔프라이스'
  });
});

// 리뷰 목록
router.get('/review', (req, res) => {
  res.render('list-review', {
    title: '리뷰 - 엠엔프라이스',
    description: '고객들의 생생한 리뷰를 확인하고 상품을 선택하세요.',
    keywords: '리뷰, 후기, 상품평, 엠엔프라이스'
  });
});

// 일반 목록 (기본)
router.get('/', (req, res) => {
  res.render('list', {
    title: '목록 - 엠엔프라이스',
    description: '엠엔프라이스의 다양한 상품과 정보를 확인하세요.',
    keywords: '목록, 상품, 정보, 엠엔프라이스'
  });
});

module.exports = router;


