function py(text, options, correct, code = '', codeOptions = false) {
  return [text, options, correct, 1, { code, codeOptions, language: 'python' }];
}

const foundations = [
  py('Пользователь ввёл 12. Что выведет программа?', ['15', '123', '12 3', 'Ошибка'], 2,
    "x = input()\nprint(x + '3')"),
  py('Что выведет программа?', ['15', '16', '18', '20'], 1, 'a = 5\nb = 2\nprint(a + b * 5)'),
  py('Какие числа появятся в выводе?', ['3 2', '2 2', '2 3', '3 0'], 3, 'print(17 // 7, 17 % 7)'),
  py('К какой переменной относится значение True после выполнения программы?', ['К x', 'К y', 'К z', 'К result'], 4,
    'x = 4\ny = 7\nz = x + y\nresult = z > 10'),
  py('Что выведет программа?', ['3 8', '8 8', '3 3', '8 3'], 2,
    'a = 3\nb = 8\na = b\nprint(a, b)'),
  py('Что выведет программа?', ['Мало', 'Много', 'Ровно', 'Много и Ровно'], 3,
    "x = 10\nif x > 10:\n    print('Много')\nelif x == 10:\n    print('Ровно')\nelse:\n    print('Мало')"),
  py('Какое значение переменной x подходит под условие?', ['7', '3', '10', '11'], 1,
    'x >= 5 and x < 10'),
  py('Что выведет программа?', ['A', 'A и B', 'A и C', 'B'], 4,
    "x = 6\nif x % 2 == 0:\n    if x > 8:\n        print('A')\n    else:\n        print('B')\nelse:\n    print('C')"),
  py('Что выведет программа?', ['3', '10', '6', '7'], 3,
    'total = 0\nfor i in range(1, 4):\n    total += i\nprint(total)'),
  py('Что выведет программа?', ['0', '1', '2', '4'], 2,
    'n = 9\nwhile n > 2:\n    n -= 4\nprint(n)'),
  py('Что выведет программа?', ['8', '3', '11', '7'], 1,
    'total = 0\nfor x in [3, -2, 0, 5]:\n    if x <= 0:\n        continue\n    total += x\nprint(total)'),
  py('Список a = [4, 8, 12]. Как получить из списка число 8 по неотрицательному индексу?', ['a[0]', 'a[2]', 'a[3]', 'a[1]'], 4, '', true),
  py('Каким станет список после выполнения кода?', ['[4, 7, 7]', '[4, 6, 7]', '[5, 7, 7]', '[4, 7, 8]'], 1,
    'a = [4, 5, 7]\na[1] += 2'),
  py('Сколько раз увеличится count?', ['1', '3', '2', '4'], 3,
    'count = 0\nfor value in [7, 4, 9, 5]:\n    if value > 5:\n        count += 1'),
  py('Что выведет программа?', ['1', '3', '5', '2'], 2,
    "stock = {'чай': 2, 'кофе': 5}\nstock['чай'] += 1\nprint(stock['чай'])"),
];

const dictionaryLevel = [
  py('Что выведет программа?', ['True True', 'False False', 'False True', 'True False'], 4,
    "counts = {'чай': 3}\nprint('чай' in counts, 3 in counts)"),
  py('Какое условие будет истинным для любого чётного целого числа n?', ['n % 2 == 0', 'n // 2 == 0', 'n % 2 == 1', 'n == 2'], 1, '', true),
  py('Какие числа напечатает цикл?', ['2, 3, 4, 5, 6, 7', '2, 4, 6', '2, 4, 6, 8', '4, 6'], 2,
    'for i in range(2, 8, 2):\n    print(i)'),
  py('Чему будет равна сумма total?', ['4', '6', '3', '10'], 4,
    'i = 1\ntotal = 0\nwhile i <= 4:\n    total += i\n    i += 1'),
  py('Что выведет код, если n равен 0?', ['Плюс', 'Минус', 'Ноль', 'Ноль и Минус'], 3,
    "n = 0\nif n > 0:\n    print('Плюс')\nelif n == 0:\n    print('Ноль')\nelse:\n    print('Минус')"),
  py('Список a содержит три числа. Как изменить только его последний элемент на 20?', ['a[0] = 20', 'a[2] = 20', 'a[1] = 20', 'a[3] = 20'], 2, '', true),
  py('Что выведет программа?', ['3 5', '2 5', '3 4', '4 5'], 1,
    'a = [2, 4]\na.append(5)\nprint(len(a), a[2])'),
  py('Какое число выведет программа?', ['13', '6', '7', '8'], 3,
    'total = 0\nfor x in [5, 6, 2]:\n    if x != 6:\n        total += x\nprint(total)'),
  py('Каким станет список?', ['[0, 7, 8]', '[4, 0, 8]', '[4, 7, 8]', '[4, 7, 0]'], 4,
    'a = [4, 7, 8]\nif a[0] < a[2]:\n    a[2] = 0'),
  py('Какая строка увеличит значение по ключу «чай» на 2, если такой ключ уже существует?', [
    "prices['чай'] += 2", "prices['чай'] = 2", 'prices += 2', "prices[2] = 'чай'",
  ], 1, '', true),
  py('Сколько ключей окажется в словаре?', ['1', '2', '3', '4'], 2,
    "d = {'a': 5}\nd['b'] = 7\nd['a'] = 9\nprint(len(d))"),
  py('Чему будет равна сумма total?', ['3', '4', '6', '9'], 3,
    "d = {'a': 3, 'b': 1, 'c': 2}\ntotal = 0\nfor key in d:\n    total += d[key]"),
  py('Что выведет программа?', ['4', 'True', 'Ошибка', '0'], 4,
    "stock = {'яблоко': 4}\nname = 'груша'\nif name in stock:\n    print(stock[name])\nelse:\n    print(0)"),
  py('Что покажет эта программа?', ['2 1', '1 2', '2 2', '1 1'], 1,
    "counts = {'a': 0, 'b': 0}\nfor letter in ['a', 'b', 'a']:\n    counts[letter] += 1\nprint(counts['a'], counts['b'])"),
  py('Что выведет программа?', ['5 8', '8 5', '4 6', '10 8'], 2,
    "orders = {'книги': 4, 'тетради': 6}\norders['книги'] += 4\norders['тетради'] -= 1\nprint(orders['книги'], orders['тетради'])"),
];

const advanced = [
  py('Что выведет программа?', ['7 4', '7 8', '8 4', '3 4'], 1,
    'a = [3, 8, 4]\na[1] = a[0] + a[2]\nprint(a[1], a[2])'),
  py('Что выведет программа?', ['8', '10', '16', '20'], 3,
    'n = 1\nwhile n < 10:\n    n *= 2\nprint(n)'),
  py('Что выведет программа?', ['23', '-7', 'Ошибка', '7'], 4,
    "prices = {'чай': 8, 'кофе': 15}\nitem = 'кофе'\nprint(prices[item] - prices['чай'])"),
  py('Что вернёт вызов difference(9, 4)?', ['5', '-5', '13', '9'], 1,
    'def difference(a, b):\n    return a - b'),
  py('Что выведет программа?', ['6', '7', '8', '5'], 2,
    'def double(n):\n    return n * 2\n\nresult = double(3) + 1\nprint(result)'),
  py('Что произойдёт, если ввести «abc»?', ['Выведется 0', 'Выведется abc', 'Выведется ошибка ввода', 'Будет запрошен ввод ещё раз'], 3,
    "try:\n    n = int(input())\n    print(n)\nexcept ValueError:\n    print('ошибка ввода')"),
  py('Что выведет программа?', ['5', '0', 'ошибка', '0 и ошибка'], 3,
    "try:\n    print(5 / 0)\nexcept ZeroDivisionError:\n    print('ошибка')"),
  py('Файл scores.txt уже есть. В каком режиме открыть его для чтения?', ['x', 'w', 'a', 'r'], 4),
  py('В файле было «старое». Его открыли в режиме w, записали «новое» и закрыли. Что будет в файле?', [
    'новое', 'староеновое', 'старое', 'новоестарое',
  ], 1),
  py('В каком режиме открыть существующий файл, чтобы дописать строку в конец и сохранить содержимое?', ['r', 'a', 'x', 'w'], 2),
  py('Файл report.txt уже существует. Что произойдёт при попытке открыть его через open("report.txt", "x")?', [
    'Содержимое файла очистится.', 'Текст можно будет добавить в конец.', 'Возникнет FileExistsError.', 'Файл откроется для чтения.',
  ], 3),
  py('Какая строка создаст объект класса Book с названием «Python» и сохранит его в переменной a?', [
    "a = Book.title('Python')", "a = Book.__init__('Python')", 'a = Book', "a = Book('Python')",
  ], 4, 'class Book:\n    def __init__(self, title):\n        self.title = title', true),
  py('Что выведет программа?', ['Чай', 'name', 'Product', 'Ошибка'], 1,
    "class Product:\n    def __init__(self, name):\n        self.name = name\n\np = Product('Чай')\nprint(p.name)"),
  py('Что выведет программа?', ['7', '12', '4', '3'], 2,
    'class Product:\n    def __init__(self, price):\n        self.price = price\n\n    def total(self, qty):\n        return self.price * qty\n\np = Product(4)\nprint(p.total(3))'),
  py('Что выведет программа?', ['1 2', '5 5', '5 2', '1 5'], 3,
    'class Counter:\n    def __init__(self, number):\n        self.number = number\n\na = Counter(1)\nb = Counter(2)\na.number = 5\nprint(a.number, b.number)'),
];

function makeTests(extra, lastTitle) {
  const questions = [...foundations, ...extra];
  return [
    ['Переменные, арифметика, условия и циклы', questions.slice(0, 10)],
    ['Циклы, списки и словари', questions.slice(10, 20)],
    [lastTitle, questions.slice(20)],
  ];
}

export const pythonBasicTests = makeTests(dictionaryLevel, 'Списки и словари');
export const pythonAdvancedTests = makeTests(advanced, 'Исключения, файлы и классы');
