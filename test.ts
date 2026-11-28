class SingletonClass {
    private _id: string;
    private _count: number = 0;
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

    increment(): void {
        this._count += 1;
    }

    get count(): number {
        return this._count;
    }
}

const firstInstance = SingletonClass.getInstance("singleID");
const secondInstance = SingletonClass.getInstance("anotherID");

console.log("동일한 인스턴스인가:", firstInstance === secondInstance);

console.log("변경 전 두 번째 변수의 카운터:", secondInstance.count);
firstInstance.increment();
console.log("첫 번째 변수로 증가시킨 후 두 번째 변수의 카운터:", secondInstance.count);
