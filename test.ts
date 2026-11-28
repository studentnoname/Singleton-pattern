class SingletonClass {
    private _id: string;
    // 클래스에 하나의 인스턴스를 보관하고 반복 요청 시 재사용합니다.
    private static instance: SingletonClass | undefined;

    private constructor(id: string){
        this._id = id;
    }

    static getInstance(id: string): SingletonClass {
        if(SingletonClass.instance){
            return SingletonClass.instance;
        }
        SingletonClass.instance = new SingletonClass(id);
        return SingletonClass.instance;
    }

    get id(): string {
        return this._id;
    }
}

const singletonpattern = SingletonClass.getInstance("singleID");
console.log(singletonpattern.id);
