type ButtonProps = {
  children: string,
  width: string
};


function Button({children, width}: ButtonProps){
    return (
        <button style={{width: width}} className="bg-stone-400 rounded-md h-8 mt-4 cursor-pointer font-medium">
            {children}
        </button>
    )
}

export default Button;