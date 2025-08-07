import { Router } from "express";
import * as user from './requesthandler.js'
import Auth from './middleware/Auth.js'



const router = Router();
router.route('/signup').post(user.signUp)
router.route('/sigin').post(user.signIn)
router.route('/profile').get(Auth,user.profile);
router.route('/listpeople').get(Auth,user.Listpeople);
router.route('/nav').get(Auth,user.nav);

export default router;