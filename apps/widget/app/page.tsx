import { Button } from "@workspace/ui/components/button"
import {add as mathAdd} from "@workspace/math/add"
import { Input }  from "@workspace/ui/components/input";

const add = (a: number, b: number) => a + b;

export default function Page() {
  return (
    <div className="flex items-center justify-center min-h-svh">
      <div className="flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Hello apps/wiget </h1>
        <Button size="sm">Button</Button>
        {mathAdd(2, 2)}
        <Input/>
      </div>
    </div>
  )
}
