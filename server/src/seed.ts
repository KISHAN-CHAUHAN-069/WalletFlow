import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create default user if not exists
  const email = 'test@example.com';
  let user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    const hashedPassword = await bcrypt.hash('password123', 10);
    user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });
    console.log(`Created default user: ${email} (password: password123)`);
  } else {
    console.log(`User ${email} already exists.`);
  }

  // Clear existing transactions for this user (optional, to start fresh)
  await prisma.transaction.deleteMany({
    where: { userId: user.id },
  });

  const today = new Date();
  const getPastDate = (daysAgo: number) => {
    const d = new Date();
    d.setDate(today.getDate() - daysAgo);
    return d;
  };

  // 5 Expenses
  const expenses = [
    {
      type: 'expense',
      amount: 45.50,
      category: 'Other Expense',
      note: 'daily needs',
      date: getPastDate(1),
    },
    {
      type: 'expense',
      amount: 15.75,
      category: 'Food & Dining',
      note: 'food',
      date: today,
    },
    {
      type: 'expense',
      amount: 72.30,
      category: 'Food & Dining',
      note: 'grocery',
      date: getPastDate(2),
    },
    {
      type: 'expense',
      amount: 120.00,
      category: 'Shopping',
      note: 'clothes',
      date: getPastDate(4),
    },
    {
      type: 'expense',
      amount: 25.00,
      category: 'Other Expense',
      note: 'barber',
      date: getPastDate(3),
    },
  ];

  // 5 Incomes (Pocket money, Internship money, Grants, Freelancing x2)
  const incomes = [
    {
      type: 'income',
      amount: 150.00,
      category: 'Gifts',
      note: 'pocket money',
      date: today,
    },
    {
      type: 'income',
      amount: 1200.00,
      category: 'Salary',
      note: 'internship money',
      date: getPastDate(1),
    },
    {
      type: 'income',
      amount: 800.00,
      category: 'Other Income',
      note: 'grants',
      date: getPastDate(5),
    },
    {
      type: 'income',
      amount: 450.00,
      category: 'Freelance',
      note: 'freelancing logo design',
      date: getPastDate(2),
    },
    {
      type: 'income',
      amount: 600.00,
      category: 'Freelance',
      note: 'freelancing website development',
      date: getPastDate(3),
    },
  ];

  const allTransactions = [...expenses, ...incomes];

  for (const t of allTransactions) {
    await prisma.transaction.create({
      data: {
        type: t.type,
        amount: t.amount,
        category: t.category,
        note: t.note,
        date: t.date,
        userId: user.id,
      },
    });
  }

  console.log(`Successfully seeded ${allTransactions.length} transactions.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
