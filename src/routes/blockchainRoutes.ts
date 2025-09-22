import { Router } from "express";
import * as controller from "../controllers/blockchainController";
import {getSolanaTokenBalance} from "../controllers/solanaToken";

import * as middleware from "../middlewares/blockchainMiddleware";
const router = Router();

router.post("/native-balance",middleware.validateWallet, controller.getNativeBalance);
router.post("/erc20-balance", middleware.validateContract,controller.getERC20Balance);
router.post("/validatesol", middleware.validateSol,getSolanaTokenBalance);
router.post("/validatetron", middleware.validateTron);


export default router;
