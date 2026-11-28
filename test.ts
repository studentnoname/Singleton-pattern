class SingletonClass {
    private _id: string;
    private static instance: SingletonClass;
    // 객체를 생성하지 않고도 클레스 자체에 소속되어 공유되는 병수나 메서드를 만듦

    private constructor(id: string){
        this._id = id;
    }

    static getInstance(id:string){
        if(SingletonClass.instance){
            return this.instance;
        }
        this.instance = new SingletonClass(id);
        return this.instance;
    }
}

const singletonpattern = SingletonClass.getInstance("singleID");
console.log(singletonpattern.id);
