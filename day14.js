//Map (Object)
var m = new Map();
m.set("name", "Aman");
m.set("Age", 22)
console.log(m);
console.log(m.has("contact")); //check if map has that key or not 
console.log(m.has("Age"));
m.clear() //removes all the key value pairs
console.log(m);
m.set("name", "Aman");
m.set("Age", 22)
console.log(m.delete("name")); //deletes specific key from the map
console.log(m);
console.log(m.get("Age")); //return the value of the key we passed



//Sets
var s=new Set() // stores only value unlike map as key value pair

s.add("Red")
s.add("black")
s.add("baby pink")
console.log(s);
console.log(s.entries());
