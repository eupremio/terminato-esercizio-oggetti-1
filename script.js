let person = {
  name: "Eupremio",
  surmame: "Cinieri",
  age: 26,
  presented() {
    console.log(
      `ciao, sono ${this.name} ${this.surmame} e ho ${this.age} anni`
    );
  },
};
person.presented();
