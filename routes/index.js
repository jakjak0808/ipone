const express = require('express');
const router = express.Router();

// 메인 페이지
router.get('/', (req, res) => {
  res.render('index', {
    title: '아이폰17 사전예약 | 최대 30% 할인 | 프로·프로맥스·에어·쿠팡 자급제 사은품 혜택 엠엔프라이스',
    description: '아이폰17 사전예약 한정 혜택! 최대 30% 할인·사은품, 아이폰17 프로·프로맥스·에어. SKT·KT·LG U+·쿠팡 자급제 가격·요금제 비교와 색상·배송·개통까지 엠엔프라이스에서',
    keywords: '아이폰17, 아이폰17사전예약, 아이폰17프로, 아이폰17에어, 최대30%할인, 사은품, 자급제, 쿠팡자급제, 요금제비교, SKT, KT, LG유플러스',
    ogImage: 'https://img.mnprice.com/data/upload/thumb_250804.jpg',
    canonical: 'http://www.mnprice.com/index.do'
  });
});

// 구매 방법 페이지
router.get('/buymethod', (req, res) => {
  res.render('buymethod', {
    title: '구매 방법 - 엠엔프라이스',
    description: '엠엔프라이스에서 상품을 구매하는 방법을 안내합니다.',
    keywords: '구매방법, 결제, 배송, 엠엔프라이스'
  });
});

// 프로젝트 뷰 페이지
router.get('/projectview', (req, res) => {
  res.render('projectview', {
    title: '프로젝트 뷰 - 엠엔프라이스',
    description: '프로젝트 상세 정보를 확인할 수 있습니다.',
    keywords: '프로젝트, 상세정보, 엠엔프라이스'
  });
});

module.exports = router;


