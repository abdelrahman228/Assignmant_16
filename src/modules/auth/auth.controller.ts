import type { Response, Request, NextFunction } from "express";
import { Router } from "express";
import authService from "./auth.service";
import { successResponse } from "../../common/response";
import { ILoginResponse } from "./auth.entity";
import * as validetors from "./auth.validation";
import { BadRequestException } from "../../common/exceptions";
import { validation } from "../../middleware";

const router = Router();

router.post('/login',
     (req: Request, res: Response, next: NextFunction): Response => {
    const validationResult = validetors.login.body.safeParse(req.body);

    if (!validationResult.success) {
        throw new BadRequestException("validation error", {error:JSON.parse(validationResult.error as unknown as string)});
    }

    const data = authService.login(req.body);
    return successResponse<ILoginResponse>({ res, data });
});

router.post('/signup',
    validation(validetors.signup),
    async (req: Request, res: Response, next: NextFunction): Promise<Response> => {
    
    const data = await authService.signup(req.body);
    return successResponse<any>({ res, status: 201, data });
});

export default router;