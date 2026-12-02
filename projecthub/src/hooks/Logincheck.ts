import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const useCustomHook = (val: boolean | undefined, path: string) => {
    const move = useNavigate()
    useEffect(() => {
        if (val) {
            move(path)
        } else {
            move('/Login')
        }
    }, [val, path, move])
};

export default useCustomHook;