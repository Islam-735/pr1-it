// Задание 1: Фильтрация активных пользователей
function getActiveUsers(users) {
    // Используем filter для получения только активных пользователей
    // Метод не изменяет исходный массив, а создает новый
    return users.filter(user => user.isActive);
  }
  
  // Задание 2: Получение массива имен пользователей
  const getUserNames = (users) => {
    // Используем map для преобразования каждого объекта в его имя
    return users.map(user => user.name);
  }
  
  // Задание 3: Поиск пользователя по ID
  function findUserById(users, id) {
    // Используем find для поиска пользователя с нужным ID
    // Если не найден, вернется undefined, поэтому используем оператор ||
    const foundUser = users.find(user => user.id === id);
    return foundUser || null;
  }
  
  // Задание 4: Подсчет статистики пользователей
  function getUsersStatistics(users) {
    // Считаем общее количество пользователей
    const total = users.length;
    
    // Считаем активных пользователей
    const active = users.filter(user => user.isActive).length;
    
    // Считаем неактивных пользователей
    const inactive = total - active;
    
    // Возвращаем объект со статистикой
    return {
      total: total,
      active: active,
      inactive: inactive
    };
  }
  
  // Задание 5: Расчет среднего возраста
  function getAverageAge(users) {
    // Проверяем, есть ли пользователи в массиве
    if (users.length === 0) {
      return 0;
    }
    
    // Используем reduce для суммирования всех возрастов
    const totalAge = users.reduce((sum, user) => sum + user.age, 0);
    
    // Вычисляем средний возраст
    const averageAge = totalAge / users.length;
    
    return averageAge;
  }
  
  // Задание 6: Группировка пользователей по городам
  function groupUsersByCity(users) {
    // Создаем пустой объект для результатов
    const grouped = {};
    
    // Проходим по каждому пользователю
    users.forEach(user => {
      // Получаем город пользователя
      const city = user.city;
      
      // Если город еще не существует в объекте, создаем для него пустой массив
      if (!grouped[city]) {
        grouped[city] = [];
      }
      
      // Добавляем пользователя в массив города
      // Используем оператор расширения (...) чтобы создать копию объекта
      grouped[city].push({...user});
    });
    
    return grouped;
  }
  
  // Примеры использования функций:
  
  const users = [
    { id: 1, name: "Anna", age: 22, city: "Moscow", isActive: true },
    { id: 2, name: "Oleg", age: 17, city: "Kazan", isActive: false },
    { id: 3, name: "Ivan", age: 30, city: "Moscow", isActive: true },
    { id: 4, name: "Maria", age: 25, city: "Sochi", isActive: false }
  ];
  
  // Тестирование функций
  console.log("Тестирование функций\n");
  
  // Задание 1
  console.log("Активные пользователи:");
  console.log(getActiveUsers(users));
  console.log();
  
  // Задание 2
  console.log("Имена пользователей:");
  console.log(getUserNames(users));
  console.log();
  
  // Задание 3
  console.log("Поиск пользователя с ID=2:");
  console.log(findUserById(users, 2));
  console.log("Поиск несуществующего пользователя (ID=99):");
  console.log(findUserById(users, 99));
  console.log();
  
  // Задание 4
  console.log("Статистика пользователей:");
  console.log(getUsersStatistics(users));
  console.log();
  
  // Задание 5
  console.log("Средний возраст:");
  console.log(getAverageAge(users));
  console.log();
  
  // Задание 6
  console.log("Группировка по городам:");
  console.log(groupUsersByCity(users));