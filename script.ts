import { PrismaClient } from "./generated/prisma";
const prisma = new PrismaClient({ log: ["query"] });

async function main() {
  // await prisma.user.deleteMany();
  // const user = await prisma.user.createMany({
  //   data: [
  //     {
  //       name: "john",
  //       email: "john@test.com",
  //       age: 27,
  //       isAdmin: false,
  //     },
  //     {
  //       name: "john",
  //       email: "abby@test.com",
  //       age: 24,
  //       isAdmin: false,
  //     },
  //     {
  //       name: "sohn",
  //       email: "abb@test.com",
  //       age: 24,
  //       isAdmin: false,
  //     },
  //   ],

    // only return specified data
    // select: {
    //   name: true,
    //   userPreference: {
    //     select : { id: true}
    //   }
    // }

    // for including properties
    // include: {
    //   userPreference: true,
    // },
  // });

  // const users = await prisma.user.findUnique({
  //   where: {
  //     // email: "abby@test.com"
  //     age_name: {
  //       age: 27,
  //       name: "john"
  //     }
  //   },
  // })

  const users = await prisma.user.findMany({
    where: {
      name: "john"
    },
    // orderBy: {
    //   age: "asc"
    // }
    // distinct: ["name"]
    // take: 2 // return first two
    // skip : 1 // can skip first and return remaining
  })

  console.log(users, "sfdf");
}

main()
  .catch((e) => {
    console.error(e.message);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
