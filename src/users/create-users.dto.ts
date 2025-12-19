import { IsString, IsInt, Min, Max, Length } from 'class-validator';

export class CreateUserDto {
    @IsString({message: 'Name must be a string'})
    @Length(2, 50, {message: 'Name must be between 2 and 50 characters'})  
    name: string;

    @IsInt({message: 'Age must be an integer'})
    @Min(0 , {message: 'Age must be at least 0'})
    @Max(120 , {message: 'Age must be at most 120'})   
    age: number;

    @IsString( {message: 'Bio must be a string'})
    @Length(0, 500 , {message: 'Bio must be at most 500 characters'}) 
    bio: string;
}   