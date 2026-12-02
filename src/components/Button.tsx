type ButtonProps = {
  children: string,
  width: string
};


function Button({children, width}: ButtonProps){
    return (
        <button style={{width: width}} className="bg-amber-600 rounded-md h-8 mt-4 cursor-pointer font-medium hover:bg-amber-700">
            {children}
        </button>
    )
}

export default Button;