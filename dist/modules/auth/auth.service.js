"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const exceptions_1 = require("../../common/exceptions");
class AuthService {
    constructor() { }
    login = (data) => {
        throw new exceptions_1.BadRequestException("Invalid credentials", { cause: { extra: "lol lol" } });
        return "Done";
    };
    signup = (data) => {
        console.log({ this: this });
        return "Done signup";
    };
}
exports.default = new AuthService();
