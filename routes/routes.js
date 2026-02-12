import express from "express";

import { register, login } from "../controllers/controller.js";

import { logout } from "../controllers/controller.js";

const router = express.Router();

/// auth routes ///

// register
router.post("/auth/register", register);

// login
router.post("/auth/login", login) ;


// logout 
router.post("/auth/logout", logout);



export default router;
