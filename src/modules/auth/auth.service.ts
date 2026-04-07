import { LoginDto, SignUpDto } from "./auth.dto";
import { IUser } from "../../common/interfaces";
import { BadRequestException, ConflictException } from "../../common/exceptions";
import { UserRepository } from "../../DB/repository";
import { generateEncryption, generateHash } from "../../common/utils/security";
import { emailTemplate, sendEmail } from "../../common/utils/email";


export class AuthnticationService {
    private readonly userRepository: UserRepository;
    constructor() {
        this.userRepository = new UserRepository();
    }


    public login = (data: LoginDto): LoginDto => {

        return data
    }

    public async signup({ email, username, password, phone }: SignUpDto): Promise<IUser> {
        const checkUserExists = await this.userRepository.findone({
            filter: { email },
            projection: "email",
            options: { lean: true }
        })
        if (checkUserExists) {
            throw new ConflictException("Email already exists")
        }

        const user = await this.userRepository.createOne({
            data: {
                email,
                username,
                password: await generateHash({ plainText: password }),
                phone:phone ? await generateEncryption(phone) : undefined
            }
        })

        if (!user) {
            throw new BadRequestException("Fail")
        }

        await sendEmail({to: email, subject:"confirm Email", html:emailTemplate({code:"123456", title:"Verify account"})})
        return user.toJSON()
    }
}

export default new AuthnticationService()