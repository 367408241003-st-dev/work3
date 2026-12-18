// map() การสร้าง array ใหม่ จาก Array เดิม
const numbers =[1,2,3];

const double = numbers.map( (num) => {return num*2}  )

console.log(double); //[2,4,6]
console.log(double); //[1,2,3]

//filter()

const computters = [ 
    { ram: 4, hdd : 100 } ,
    { ram: 8, hdd : 200 } ,
    { ram: 16, hdd : 300 } ,
    { ram: 32, hdd : 400 } ,
]

computters.filter((computters) => computters.ram ===32)
console.log(iHaveCpu); //[{rem: 32 hdd:400}]

const newCom = computters.filter (
    (com) => com.ram > 16,// 
);


    
