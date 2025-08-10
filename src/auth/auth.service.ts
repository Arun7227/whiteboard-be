import { ConflictException, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from  "bcrypt"
import { LoginDto, TeacherSignupDto } from './auth.dto';
import { JwtService } from '@nestjs/jwt';
import { Subject } from 'rxjs';
import { InjectModel } from '@nestjs/mongoose';
import { User } from 'src/schemas/user.schema';
import { Model } from 'mongoose';
import { Role } from './auth.enum';
import { Teacher } from 'src/schemas/teacher.schema';
@Injectable()
export class AuthService {
    constructor(
        @InjectModel(User.name) private readonly userModel:Model<User>,
        @InjectModel(Teacher.name) private readonly teacherModel:Model<Teacher>,
        private readonly jwetService:JwtService,
        @Inject('jwtRefersh') private readonly jwtrefresh:JwtService
    ){}

    async signup(data:TeacherSignupDto){
        const user= await this.isUserExist(data.email);
        if(user){
           throw new ConflictException('user already exists')
        }
        const hashpassword=await this.encryptPassword(data.password);
        const newUser:any= await this.userModel.create({
         name:data.name,
         email:data.email,
         role:data.role,
         password:hashpassword
        })
        if(newUser.role==Role.Teacher){
         const newTeacher=await this.teacherModel.create({
            subject:data.subject,
            user:newUser.id
         })
         newUser.teacher=newTeacher.id
        }
      const {password,...rest}=newUser?._doc

        return rest
    }
    async login(data:LoginDto){
         const user=await this.validateUser(data.email)
         if(!user){
            throw new UnauthorizedException('user not found')
         }
        const isPasswordValid=await bcrypt.compare(data.password,user.password);
        if(!isPasswordValid){
            throw new UnauthorizedException('INVALID CREDENTIALS')
        }
        const {password,...rest}=user
       return rest
    }
     async isUserExist(email:string){
         return await this.userModel.findOne({email}).lean().exec()
     }
         async isUserExistById(id:string){
         return await this.userModel.findById(id).lean().exec()
     }
     async validateUser(email:string){
        const user=await this.isUserExist(email);
        if(!user){
            throw new UnauthorizedException('INVALID CREDENTIALS')
        }
    
        return user
     }


     async encryptPassword(password:string){
        const hashPassword=await bcrypt.hash(password,12)
        return hashPassword
     }
      generateAccessToken(user){
       const {_id,email,role,name}=user
       return  this.jwetService.sign({
            id:_id,
            email:email,
            role:role,
            name:name
        })
     }
      genrateRefreshToken(user){
       const {id}=user
      return  this.jwtrefresh.sign({
        id:id
       })

     }
}
