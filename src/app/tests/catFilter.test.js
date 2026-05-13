// @ts-nocheck

const requestTypeMap = {
  breeding: "Разведение",
  meeting: "Компаньон",
};

const isCatMatchFilters = (cat, currentFilters) => {
  // 1. Проверка типа запроса
  if (currentFilters.requestType && currentFilters.requestType !== "") {
    const expectedType = requestTypeMap[currentFilters.requestType];
    if (!expectedType || cat.requestType !== expectedType) return false;
  }

  // 2. Проверка пола
  if (
    currentFilters.gender &&
    currentFilters.gender !== "Не важно" &&
    currentFilters.gender !== ""
  ) {
    if (cat.gender !== currentFilters.gender) return false;
  }

  // 3. Проверка цвета
  if (
    currentFilters.color &&
    Array.isArray(currentFilters.color) &&
    currentFilters.color.length > 0
  ) {
    if (!currentFilters.color.includes(cat.color)) return false;
  }

  // 4. Проверка города
  if (currentFilters.city && currentFilters.city !== "") {
    const filterCityName =
      typeof currentFilters.city === "object"
        ? currentFilters.city.label
        : currentFilters.city;
    if (filterCityName && cat.city !== filterCityName) {
      return false;
    }
  }

  return true;
};

const mockCats = [
  {
    id: "moemuk4sgcnmw9554lj",
    name: "Белла",
    city: "Новосибирск",
    color: "Чёрно-белый",
    gender: "Женский",
    requestType: "Компаньон",
    specialNeeds: "Гипоаллергенный корм",
  },
  {
    id: "moemuk4smp6po01lya9",
    name: "Зефир",
    city: "Новосибирск",
    color: "Трёхцветный",
    gender: "Женский",
    requestType: "Компаньон",
    specialNeeds: "Инвалидность",
  },
  {
    id: "moemuk4s25tkofhbkjw",
    name: "Матильда",
    city: "Екатеринбург",
    color: "Серый",
    gender: "Женский",
    requestType: "Компаньон",
    specialNeeds: "Инвалидность",
  },
  {
    id: "test_cat_4",
    name: "Барсик",
    city: "Новосибирск",
    color: "Рыжий",
    gender: "Мужской",
    requestType: "Компаньон",
    specialNeeds: "",
  },
];

// ========== ТЕСТЫ ==========

describe("Логика фильтрации котов (isCatMatchFilters)", () => {
  test('ДОЛЖЕН вернуть только Беллу, если выбран город "Новосибирск" и цвет "Чёрно-белый"', () => {
    const filters = {
      city: "Новосибирск",
      color: ["Чёрно-белый"],
      gender: "",
      requestType: "",
    };

    const result = mockCats.filter((cat) => isCatMatchFilters(cat, filters));

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Белла");

    const names = result.map((c) => c.name);
    expect(names).not.toContain("Зефир");
    expect(names).not.toContain("Матильда");
  });

  test("ДОЛЖЕН вернуть всех котов, если фильтры пустые", () => {
    const filters = {};
    const result = mockCats.filter((cat) => isCatMatchFilters(cat, filters));

    expect(result).toHaveLength(mockCats.length);
  });

  test("ДОЛЖЕН фильтровать по городу (строка)", () => {
    const filters = { city: "Екатеринбург" };
    const result = mockCats.filter((cat) => isCatMatchFilters(cat, filters));

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Матильда");
  });

  test("ДОЛЖЕН фильтровать по городу (объект с label)", () => {
    const filters = { city: { label: "Новосибирск", value: "nsk" } };
    const result = mockCats.filter((cat) => isCatMatchFilters(cat, filters));

    expect(result).toHaveLength(3);
    expect(result.map((c) => c.name)).toEqual(
      expect.arrayContaining(["Белла", "Зефир", "Барсик"]),
    );
  });

  test("ДОЛЖЕН фильтровать по полу", () => {
    const filters = { gender: "Мужской" };
    const result = mockCats.filter((cat) => isCatMatchFilters(cat, filters));

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Барсик");
  });

  test('ДОЛЖЕН игнорировать пол, если выбрано "not important"', () => {
    const filters = { gender: "Не важно" };
    const result = mockCats.filter((cat) => isCatMatchFilters(cat, filters));

    expect(result).toHaveLength(mockCats.length);
  });

  test("ДОЛЖЕН фильтровать по нескольким цветам (логика ИЛИ для цветов)", () => {
    const filters = { color: ["Рыжий", "Серый"] };
    const result = mockCats.filter((cat) => isCatMatchFilters(cat, filters));

    expect(result).toHaveLength(2);
    const names = result.map((c) => c.name);
    expect(names).toContain("Матильда");
    expect(names).toContain("Барсик");
    expect(names).not.toContain("Белла");
  });

  test("КОМБИНИРОВАННЫЙ: Город + Пол + Цвет", () => {
    const filters = {
      city: "Новосибирск",
      gender: "Женский",
      color: ["Трёхцветный"],
    };

    const result = mockCats.filter((cat) => isCatMatchFilters(cat, filters));

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Зефир");
  });

  test("КОМБИНИРОВАННЫЙ: Несуществующее сочетание должно вернуть пустой массив", () => {
    const filters = {
      city: "Екатеринбург",
      color: ["Рыжий"],
    };

    const result = mockCats.filter((cat) => isCatMatchFilters(cat, filters));

    expect(result).toHaveLength(0);
    expect(result).toEqual([]);
  });

  test("Фильтрация по requestType через маппинг", () => {
    // Передаем ключ 'meeting', который должен замаппиться в 'Компаньон'
    const filters = { requestType: "meeting" };
    const result = mockCats.filter((cat) => isCatMatchFilters(cat, filters));

    expect(result).toHaveLength(mockCats.length);
  });
});
