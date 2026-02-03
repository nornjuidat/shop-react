import { useContext,createContext } from "react";
import { context } from "./createcontext";
import { Children } from "react";
export default function A(){
    return(
        <>

        {/* <C1 level="1">TITLE</C1>
        <C1 level="3">TITLE</C1>
        <C1 level="6">TITLE</C1> */}
        <hr></hr>
        {/* <C >TITLE</C>
        <C >TITLE</C>
        <C >TITLE</C> */}
        {/* <B1>
            <C1 level="1">TITLE</C1>
            <C1 level="1">TITLE</C1>
            <C1 level="1">TITLE</C1>
            <B1>
                <C1 level="6">TITLE</C1>
                <C1 level="6">TITLE</C1>
                <C1 level="6">TITLE</C1>
            </B1>
        </B1> */}
            {/* <B  level="1">
                <C>heading</C>
                <C>heading</C>
                <C>heading</C>
                <B level={3}>
                    <C>heading</C>
                    <C>heading</C>
                    <C>heading</C>
                    <B level={6}>
                        <C>heading</C>
                        <C>heading</C>
                        <C>heading</C>
                    </B>
                </B>
            </B> */}
            <B2  >
                <C>heading</C>
                <C>heading</C>
                <C>heading</C>
                <B2 >
                    <C>heading</C>
                    <C>heading</C>
                    <C>heading</C>
                    <B2 >
                        <C>heading</C>
                        <C>heading</C>
                        <C>heading</C>
                    </B2>
                </B2>
            </B2>
        </>
    );
}

export  function B({level,children})
{
    
    
    return(
        <>
         <section>
        <context.Provider value={Number(level)}>
            {children}
        </context.Provider >
        </section>
        </>
    );
}

export  function B2({children})
{
    
     let level=useContext(context);
    return(
        <>
         <section>
        <context.Provider value={Number(level+2)}>
             {/* <context.Provider value={5}> */}
            {children}
        </context.Provider >
       {/* {children}  */}
        </section>
        </>
    );
}
export  function B1({level,children})
{
    return(
        <>
         <section>
        
            {children}
        
        </section>
        </>
    );
}

export  function C({children})
{
     let level=useContext(context);
    
        switch(level)
        {
            case 1:
                return <h1>{children}</h1>
                break;
            case 2:
                return <h2>{children}</h2>
                break;
            case 3:
                return <h3>{children}</h3>
                break;
            case 4:
                return <h4>{children}</h4>
                break;
            case 5:
                return <h5>{children}</h5>
                break;
            case 6:
                return <h6>{children}</h6>
                break;   
            default:throw Error('hello unknown level '+level);
                
        }
        
    
}

export  function C1({level,children})
{
    
    //let level=useContext(levelContext);
        switch(level)
        {
            case '1':
                return <h1>{children}</h1>
                break;
            case '2':
                return <h2>{children}</h2>
                break;
            case '3':
                return <h3>{children}</h3>
                break;
            case '4':
                return <h4>{children}</h4>
                break;
            case '5':
                return <h5>{children}</h5>
                break;
            case '6':
                return <h6>{children}</h6>
                break;   
            default:throw Error('unknown level '+level);
                
        }
        
    
}