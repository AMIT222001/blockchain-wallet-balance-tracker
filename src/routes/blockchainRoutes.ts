import { Router } from "express";
import * as controller from "../controllers/blockchainController";
import * as middleware from "../middlewares/blockchainMiddleware";
const router = Router();

router.post("/native-balance",middleware.validateWallet, controller.getNativeBalance);
router.post("/erc20-balance", middleware.validateContract,controller.getERC20Balance);


export default router;
