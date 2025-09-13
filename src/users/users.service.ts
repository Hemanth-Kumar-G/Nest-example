import { Injectable } from "@nestjs/common";
import { CreateUserDto } from "./dto/create-user.dto";
import { updatedUserDto } from "./dto/updates-user.dto";
import { NotFoundException } from "@nestjs/common";

@Injectable()
export class UsersService {
  private users = [
    {
      id: 1,
      name: "Hemanth1",
      email: "hemanth00@gmail.com",
      role: "ADMIN",
    },
    {
      id: 2,
      name: "Hemanth2",
      email: "hemanth00@gmail.com",
      role: "ADMIN",
    },
    {
      id: 3,
      name: "Hemanth3",
      email: "hemanth00@gmail.com",
      role: "ADMIN",
    },
    {
      id: 4,
      name: "Hemanth3",
      email: "hemanth00@gmail.com",
      role: "ADMIN",
    },
  ];

  findALL(role?: "INTERN" | "ENGINEER" | "ADMIN") {
    if (role) {
      const roles = this.users.filter((user) => user.role === role);

      if (roles.length === 0) {
        throw new NotFoundException("User Role not found");
      }
      return roles;
    }

    return this.users;
  }

  findOne(id: number) {
    const user = this.users.find((user) => user.id === id);

    if (!user) {
      throw new NotFoundException(" User not found");
    }
    return user;
  }

  create(createUserDto: CreateUserDto) {
    const userByHighestId = [...this.users].sort((a, b) => b.id - a.id);

    const newUser = {
      id: userByHighestId[0].id + 1,
      ...createUserDto,
    };

    this.users.push(newUser);
    return newUser;
  }

  update(id: number, updatedUser: updatedUserDto) {
    this.users = this.users.map((user) => {
      if (user.id === id) {
        return { ...user, ...updatedUser };
      }
      return user;
    });

    return this.findOne(id);
  }

  delete(id: number) {
    const removedUser = this.findOne(id);

    this.users = this.users.filter((user) => user.id !== id);
    return removedUser;
  }
}
