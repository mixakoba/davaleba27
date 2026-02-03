
// RESEARCH_FILE //
const jsonBasics = {
    format: "JSON",
    fullName: "JavaScript Object Notation",
    supports: ["string", "number", "boolean", "array", "object", "null"],
    usedFor: ["APIs", "data exchange", "configuration"]
};

const simpleObject = {
    name: "Alex",
    age: 25,
    active: true
};

const simpleJSON = JSON.stringify(simpleObject);

const parsedSimpleObject = JSON.parse(simpleJSON);

const nestedObject = {
    user: {
        id: 1,
        profile: {
            username: "user01",
            email: "user01@mail.com"
        }
    }
};

const nestedJSON = JSON.stringify(nestedObject, null, 2);

const parsedNested = JSON.parse(nestedJSON);

const userFilter = {
    id: 2,
    username: "filteredUser",
    email: "filtered@mail.com",
    password: "secret"
};

const filteredJSON = JSON.stringify(userFilter, ["username", "email"]);

const library = {
    owner: "Student",
    books: [
        { title: "Book A", author: "Author A", isRead: true },
        { title: "Book B", author: "Author B", isRead: false },
        { title: "Book C", author: "Author C", isRead: true }
    ],
    address: {
        city: "Tbilisi",
        street: "Main"
    }
};

const libraryJSON = JSON.stringify(library);

const libraryLength = libraryJSON.length;

const serverText =
    '{"status":"success","data":{"count":2,"users":[{"id":1,"name":"Dato"},{"id":2,"name":"Luka"}]}}';

const serverObject = JSON.parse(serverText);

const usersArray = serverObject.data.users;

usersArray.push({ id: 3, name: "Student" });

const updatedServerJSON = JSON.stringify(serverObject);

let invalidResult;

try {
    JSON.parse('{"name": Nika}');
} catch (e) {
    invalidResult = e.message;
}

const todosSample = [
    { userId: 1, id: 1, title: "task one", completed: false },
    { userId: 1, id: 2, title: "task two", completed: true },
    { userId: 1, id: 3, title: "task three", completed: false },
    { userId: 1, id: 4, title: "task four", completed: true },
    { userId: 1, id: 5, title: "task five", completed: true }
];

const completedTodos = todosSample.filter(t => t.completed);

const apiExamples = {
    weather: {
        city: "Tbilisi",
        main: {
            temp: 22,
            humidity: 55
        },
        weather: [
            {
                main: "Clear",
                description: "clear sky"
            }
        ]
    },
    pokemon: {
        name: "pikachu",
        height: 4,
        weight: 60,
        types: [
            {
                type: {
                    name: "electric"
                }
            }
        ]
    },
    movie: {
        title: "Inception",
        year: 2010,
        rating: 8.8
    }
};

const apiJSON = JSON.stringify(apiExamples, null, 2);

const parsedAPI = JSON.parse(apiJSON);

const jsonArrayExample = [
    { id: 1, value: "A" },
    { id: 2, value: "B" },
    { id: 3, value: "C" }
];

const jsonArrayString = JSON.stringify(jsonArrayExample);

const parsedArray = JSON.parse(jsonArrayString);

const configJSON = JSON.stringify({
    theme: "dark",
    language: "en",
    layout: "grid"
});

const parsedConfig = JSON.parse(configJSON);

const deepStructure = {
    level1: {
        level2: {
            level3: {
                data: [1, 2, 3, 4]
            }
        }
    }
};

const deepJSON = JSON.stringify(deepStructure);

const deepParsed = JSON.parse(deepJSON);

const stringifyWithSpacing = JSON.stringify(deepParsed, null, 4);

const profile = {
    id: 99,
    name: "User",
    skills: ["HTML", "CSS", "JS"],
    online: true
};

const profileJSON = JSON.stringify(profile);

const restoredProfile = JSON.parse(profileJSON);

const mixedData = {
    text: "hello",
    number: 42,
    bool: false,
    empty: null
};

const mixedJSON = JSON.stringify(mixedData);

const parsedMixed = JSON.parse(mixedJSON);

const dataSet = {
    total: 3,
    items: [
        { id: 1, status: "active" },
        { id: 2, status: "inactive" },
        { id: 3, status: "active" }
    ]
};

const activeItems = dataSet.items.filter(i => i.status === "active");

const dataSetJSON = JSON.stringify(dataSet);

const finalParsedDataSet = JSON.parse(dataSetJSON);

const lengthCheck = dataSetJSON.length;

const resultSummary = {
    basics: jsonBasics,
    simple: parsedSimpleObject,
    nested: parsedNested,
    filtered: filteredJSON,
    librarySize: libraryLength,
    users: usersArray,
    completed: completedTodos,
    invalidError: invalidResult,
    activeItems: activeItems
};

JSON.stringify(resultSummary);


// DAVALEBEBI //

const weatherAPIExample={
    weather: [
        { main: "Clear", description: "clear sky" }
    ],
    main: {temp:25},
    name: "Tbilisi"
}

const pokemonAPIExample={
    name:"pikachu",
    height:4,
    weight:60,
}

const movieAPIExample={
    title:"inception",
    year:"2010",
    genre:"Action",
    imdbRating:"8.8"
}

console.log(weatherAPIExample.main);
console.log(pokemonAPIExample.name);
console.log(movieAPIExample.imdbRating);




const user={
    username:"mikheil",
    email:"mikhakoba@gmail.com",
    password:"123456",
    age:16
}

const userJSON=JSON.stringify(user, ["email", "username"]);
console.log(userJSON);





const myLibrary= {
    owner:"Mikheil",
    books:[
        { title:"Harry Potter and the Philosopher's Stone",author:"J.K. Rowling",isRead:true },
        { title:"Harry Potter and the Chamber of Secrets",author:"J.K. Rowling",isRead:true },
        { title:"Harry Potter and the Prisoner of Azkaban",author:"J.K. Rowling",isRead:false }
    ],
    address: {
        city:"Tbilisi",
        street:"Fanaskerteli"
    }
}

const libraryJSON=JSON.stringify(myLibrary);
console.log(libraryJSON);
console.log("JSON length:",libraryJSON.length);



const serverResponse={
    status:"success",
    data:{"count":2,
        users:[
        {"id":1,"name":"დათო"},
        {"id":2,"name":"ლუკა"}]
    }}

const parsedResponse=JSON.parse(serverResponse);

console.log(parsedResponse.data.users);

parsedResponse.data.users.push({
    id: 3,
    name:"Mikheil"
});
const updatedResponseJSON=JSON.stringify(parsedResponse);
console.log(updatedResponseJSON);



const invalidJSON='{"name": ნიკა}'

const invalidJSONParsed=JSON.parse(invalidJSON);
console.log(invalidJSONParsed);



const todos = [
    { userId:1,id:1,title:"delectus aut autem",completed:false },
    { userId:1,id:2,title:"quis ut nam facilis",completed:true },
    { userId:1,id:3,title:"fugiat veniam minus",completed:false },
    { userId:1,id:4,title:"et porro tempora",completed:true },
    { userId:1,id:5,title:"laboriosam mollitia",completed:true }
];

const completedTodos=todos.filter(todo => todo.completed === true);
console.log(completedTodos);