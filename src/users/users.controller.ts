import { Body, Controller, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './create-users.dto';


@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get()
    getAllUsers() {
        return this.usersService.getAllUsers();
    }
    // @Get('about')
    // getAllUsersAbout(): string {
    //     return 'Hello About Users!';
    // }
    // //users/search?name=rahimjon&age=22
    // @Get('search')
    // getUserSearch(@Query('name') name: string, @Query('age') age: string): string {
    //     return 'User with name:' + name + ' and age: ' + age;
    // }

    @Get(':id')
    getUserById(@Param('id') id: string) {
        return this.usersService.getUserById(Number(id));
    }


    @Post()
    createUser(@Body() body: CreateUserDto) {
        return this.usersService.createUser(body);
    }

    // @Put(':id')
    // updateUser(@Param('id') id: string, @Body() body: any) {
    //     return {message: 'User with id ' + id + ' updated successfully', data: body};
    // }
    // @Delete (':id')
    // deleteUser(@Param('id') id: string) {
    //     return {message: 'User with id ' + id + ' deleted successfully'};
    // }
}

