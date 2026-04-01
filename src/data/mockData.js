// Mock transaction data for the finance dashboard

const categories = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Bills & Utilities',
  'Healthcare',
  'Education',
  'Travel',
  'Groceries',
  'Subscriptions',
];

const incomeCategories = [
  'Salary',
  'Freelance',
  'Investments',
  'Refund',
  'Gift',
];

function generateId() {
  return Math.random().toString(36).substring(2, 10);
}

function randomBetween(min, max) {
  return Math.round((Math.random() * (max - min) + min) * 100) / 100;
}

function generateTransactions() {
  const transactions = [];
  const now = new Date(2026, 2, 31); // March 31, 2026

  for (let i = 0; i < 60; i++) {
    const daysAgo = Math.floor(Math.random() * 180);
    const date = new Date(now);
    date.setDate(date.getDate() - daysAgo);

    const isExpense = Math.random() > 0.3;
    const type = isExpense ? 'expense' : 'income';
    const category = isExpense
      ? categories[Math.floor(Math.random() * categories.length)]
      : incomeCategories[Math.floor(Math.random() * incomeCategories.length)];

    let amount;
    if (type === 'income') {
      if (category === 'Salary') amount = randomBetween(3000, 5500);
      else if (category === 'Freelance') amount = randomBetween(500, 2000);
      else if (category === 'Investments') amount = randomBetween(100, 800);
      else amount = randomBetween(20, 300);
    } else {
      if (category === 'Bills & Utilities') amount = randomBetween(50, 300);
      else if (category === 'Food & Dining') amount = randomBetween(10, 80);
      else if (category === 'Shopping') amount = randomBetween(20, 250);
      else if (category === 'Transportation') amount = randomBetween(5, 60);
      else if (category === 'Entertainment') amount = randomBetween(10, 100);
      else if (category === 'Travel') amount = randomBetween(100, 1200);
      else if (category === 'Groceries') amount = randomBetween(30, 150);
      else if (category === 'Subscriptions') amount = randomBetween(5, 30);
      else amount = randomBetween(10, 200);
    }

    const descriptions = {
      'Food & Dining': ['Restaurant lunch', 'Coffee shop', 'Dinner out', 'Fast food', 'Bakery'],
      'Transportation': ['Uber ride', 'Gas station', 'Parking fee', 'Metro card', 'Bus fare'],
      'Shopping': ['Online purchase', 'Clothing store', 'Electronics', 'Home decor', 'Amazon order'],
      'Entertainment': ['Movie tickets', 'Concert', 'Streaming service', 'Game purchase', 'Museum visit'],
      'Bills & Utilities': ['Electricity bill', 'Water bill', 'Internet bill', 'Phone bill', 'Rent'],
      'Healthcare': ['Doctor visit', 'Pharmacy', 'Lab test', 'Health insurance', 'Dental checkup'],
      'Education': ['Online course', 'Books', 'Workshop fee', 'Tuition', 'Stationery'],
      'Travel': ['Flight ticket', 'Hotel booking', 'Travel insurance', 'Airport transfer', 'Vacation rental'],
      'Groceries': ['Weekly groceries', 'Fresh produce', 'Pantry restock', 'Organic market', 'Dairy products'],
      'Subscriptions': ['Netflix', 'Spotify', 'Cloud storage', 'News subscription', 'Gym membership'],
      'Salary': ['Monthly salary', 'Salary deposit', 'Pay day'],
      'Freelance': ['Client payment', 'Project fee', 'Contract work', 'Consulting fee'],
      'Investments': ['Dividend income', 'Stock sale', 'Interest earned', 'Mutual fund return'],
      'Refund': ['Product refund', 'Service refund', 'Tax refund', 'Insurance claim'],
      'Gift': ['Birthday gift', 'Cash gift', 'Reward points', 'Bonus'],
    };

    const descList = descriptions[category] || ['Transaction'];
    const description = descList[Math.floor(Math.random() * descList.length)];

    transactions.push({
      id: generateId(),
      date: date.toISOString().split('T')[0],
      amount,
      category,
      type,
      description,
    });
  }

  return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
}

export const initialTransactions = generateTransactions();

export const allCategories = [...categories, ...incomeCategories];
export const expenseCategories = categories;
export const incomeOnlyCategories = incomeCategories;
