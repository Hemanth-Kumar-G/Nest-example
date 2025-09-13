import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  ParseIntPipe,
  ValidationPipe,
} from "@nestjs/common";
import { UsersService } from "./users.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { updatedUserDto } from "./dto/updates-user.dto";

@Controller("users")
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Get() // GET /users or /users?role=value
  findAll(@Query("role") role?: "INTERN" | "ENGINEER" | "ADMIN") {
    return this.userService.findALL(role);
  }

  @Get("interns") // GET /users/interns
  findAllInterns() {
    return this.userService.findALL("INTERN");
  }

  @Get(":id") // GET /users/:id
  findOne(@Param("id", ParseIntPipe) id: number) {
    return this.userService.findOne(id);
  }

  @Post() // Post /users
  create(
    @Body(ValidationPipe)
    CreateUserDto: CreateUserDto,
  ) {
    return this.userService.create(CreateUserDto);
  }

  @Patch(":id") // Patch /users/:id
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body(ValidationPipe)
    updatedUserDto: updatedUserDto,
  ) {
    return this.userService.update(id, updatedUserDto);
  }

  @Delete(":id") // DELETE /users/:id
  delete(@Param("id", ParseIntPipe) id: number) {
    return this.userService.delete(id);
  }
}
