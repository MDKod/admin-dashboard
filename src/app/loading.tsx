import { FC } from "react"
import { BiLoader } from "react-icons/bi";

const Loading: FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-75 gap-3">
      <BiLoader className="text-4xl text-zinc-400 animate-spin" />
      <p className="text-sm text-zinc-500">Yükleniyor...</p>
    </div>
  )
}

export default Loading;