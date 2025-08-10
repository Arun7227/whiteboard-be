import { ConflictException, Injectable } from '@nestjs/common';
import { createStudentDto } from './dto/createuser.dto';
import { AuthService } from 'src/auth/auth.service';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from 'src/schemas/user.schema';
import { Role } from 'src/auth/auth.enum';
import { Student } from 'src/schemas/student.schema';

@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User.name) private readonly userModel:Model<User>,
        @InjectModel(Student.name) private readonly studentModel:Model<Student>,
        private readonly auth:AuthService
    ){}
    async createStudent(data:createStudentDto,createdBy:string){
     const userExist=await this.auth.isUserExist(data.email)
     if(userExist){
        throw new ConflictException('user already exist')
     }
     const generatePassword="ArunArun123"
     const hashedpassword=await this.auth.encryptPassword(generatePassword)
   const newUser:any= await this.userModel.create({
         name:data.name,
         email:data.email,
         role:data.role??Role.Student,
         password:hashedpassword
        })
        if(newUser.role==Role.Student){
         const newStudent=await this.studentModel.create({
            class:data.classRoomId,
            section:data?.section,
            createdBy:createdBy,
            user:newUser.id
         })
         newUser.student=newStudent.id
        }
        const {password,...rest}=newUser?._doc
        return {
            ...rest,password:generatePassword
        }
     }
     async getStudents(teacherId:string){
        return await this.studentModel.find({createdBy:teacherId}).populate('user')
     }
    }

