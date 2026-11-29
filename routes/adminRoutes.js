import express from 'express';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { delUser, getDonarList, getHospitalList, getOrganisationList } from '../controllers/adminController.js';
import { adminMiddleware } from '../middlewares/adminMiddleware.js';

const router = express.Router();

//routes
router.get('/donar-list', authMiddleware, adminMiddleware, getDonarList);
router.get('/hospital-list', authMiddleware, adminMiddleware, getHospitalList);
router.get('/organisation-list', authMiddleware, adminMiddleware, getOrganisationList);
router.get('/delete/user/:id', authMiddleware, adminMiddleware, delUser);

export default router;