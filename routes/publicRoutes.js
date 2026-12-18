const express = require('express');
const router = express.Router();
const pub = require('../controllers/publicController');

router.get('/home', pub.getHomeData);
router.get('/gallery/:id', pub.getPhotoGallery);
router.post('/food-donation', pub.submitFoodDonation);
router.post('/contact', pub.submitContactMessage);
router.get('/board-of-directors', pub.getBoardOfDirectors);
router.get('/former-directors', pub.getFormerDirectors);
router.get('/trust-members', pub.getTrustMembers);
router.get('/sisters', pub.getSisters);
router.get('/caretakers', pub.getCaretakers);
router.get('/birthdays', pub.getTodaysBirthdays);
router.get('/sponsors-today', pub.getTodaysSponsors);

module.exports = router;
