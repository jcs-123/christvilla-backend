const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { createUploader } = require('../middleware/upload');

const crud = require('../controllers/crudController');
const gallery = require('../controllers/galleryController');
const benefactor = require('../controllers/benefactorController');
const inmate = require('../controllers/inmateController');

// All admin routes are JWT protected
router.use(protect);

// Dashboard summary stats
router.get('/stats', crud.getDashboardStats);

// Slider Images
const sliderUpload = createUploader('images');
router.get('/sliders', crud.getSliders);
router.post('/sliders', sliderUpload.single('image'), crud.createSlider);
router.put('/sliders/:id', sliderUpload.single('image'), crud.updateSlider);
router.delete('/sliders/:id', crud.deleteSlider);

// Photo Gallery (Albums + Multi-photo upload)
const thumbUpload = createUploader('thumbnail');
const galleryUpload = createUploader('gallery');
router.get('/gallery/albums', gallery.getAlbums);
router.post('/gallery/albums', thumbUpload.single('image'), gallery.createAlbum);
router.put('/gallery/albums/:id', thumbUpload.single('image'), gallery.updateAlbum);
router.delete('/gallery/albums/:id', gallery.deleteAlbum);
router.get('/gallery/albums/:id/photos', gallery.getAlbumPhotos);
router.post(
  '/gallery/albums/:id/photos',
  galleryUpload.array('files', 30),
  gallery.uploadAlbumPhotos
);
router.delete('/gallery/photos/:photoId', gallery.deleteGalleryPhoto);

// News & Events
const newsUpload = createUploader('newsimages');
router.get('/news', crud.getNews);
router.post('/news', newsUpload.single('image'), crud.createNews);
router.put('/news/:id', newsUpload.single('image'), crud.updateNews);
router.delete('/news/:id', crud.deleteNews);

// Bible Words
const bibleUpload = createUploader('bibleimages');
router.get('/bible', crud.getBibleWords);
router.post('/bible', bibleUpload.single('image'), crud.createBibleWord);
router.put('/bible/:id', bibleUpload.single('image'), crud.updateBibleWord);
router.delete('/bible/:id', crud.deleteBibleWord);

// Food Donations
router.get('/food-donations', crud.getFoodDonations);
router.delete('/food-donations/:id', crud.deleteFoodDonation);

// Board of Directors
const boardUpload = createUploader('boardOfDirectors');
router.get('/board-directors', crud.boardDirectors.getAll);
router.post('/board-directors', boardUpload.single('image'), crud.boardDirectors.create);
router.put('/board-directors/:id', boardUpload.single('image'), crud.boardDirectors.update);
router.delete('/board-directors/:id', crud.boardDirectors.remove);

// Former Directors
const formerUpload = createUploader('formerDirectors');
router.get('/former-directors', crud.formerDirectors.getAll);
router.post('/former-directors', formerUpload.single('image'), crud.formerDirectors.create);
router.put('/former-directors/:id', formerUpload.single('image'), crud.formerDirectors.update);
router.delete('/former-directors/:id', crud.formerDirectors.remove);

// Trust Members
const trustUpload = createUploader('trustmembers');
router.get('/trust-members', crud.trustMembers.getAll);
router.post('/trust-members', trustUpload.single('image'), crud.trustMembers.create);
router.put('/trust-members/:id', trustUpload.single('image'), crud.trustMembers.update);
router.delete('/trust-members/:id', crud.trustMembers.remove);

// Administration
const adminUpload = createUploader('administration');
router.get('/administration', crud.administration.getAll);
router.post('/administration', adminUpload.single('image'), crud.administration.create);
router.put('/administration/:id', adminUpload.single('image'), crud.administration.update);
router.delete('/administration/:id', crud.administration.remove);

// Sisters Who Worked Here
const sistersUpload = createUploader('sistersWhoWorkedHere');
router.get('/sisters', crud.getSisters);
router.post('/sisters', sistersUpload.single('image'), crud.createSister);
router.put('/sisters/:id', sistersUpload.single('image'), crud.updateSister);
router.delete('/sisters/:id', crud.deleteSister);

// Caretakers & Office Staff
const caretakersUpload = createUploader('caretakersAndOfficeStaffs');
router.get('/caretakers', crud.getCaretakers);
router.post('/caretakers', caretakersUpload.single('image'), crud.createCaretaker);
router.put('/caretakers/:id', caretakersUpload.single('image'), crud.updateCaretaker);
router.delete('/caretakers/:id', crud.deleteCaretaker);

// Benefactors
router.get('/benefactors', benefactor.getBenefactors);
router.get('/benefactors/unavailable-dates', benefactor.getUnavailableDates);
router.get('/benefactors/available-times', benefactor.getAvailableTimes);
router.post('/benefactors', benefactor.createBenefactor);
router.put('/benefactors/:id', benefactor.updateBenefactor);
router.delete('/benefactors/:id', benefactor.deleteBenefactor);

// Inmates
const inmatesUpload = createUploader('inmates');
router.get('/inmates', inmate.getInmates);
router.get('/inmates/:id', inmate.getInmateById);
router.post('/inmates', inmatesUpload.single('image'), inmate.createInmate);
router.put('/inmates/:id', inmatesUpload.single('image'), inmate.updateInmate);
router.delete('/inmates/:id', inmate.deleteInmate);

// Contact Messages
router.get('/messages', crud.getMessages);
router.patch('/messages/:id/check', crud.markMessageChecked);
router.delete('/messages/:id', crud.deleteMessage);

module.exports = router;
