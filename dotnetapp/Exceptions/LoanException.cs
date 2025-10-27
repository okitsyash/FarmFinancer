

namespace  dotnetapp.Exceptions{

    public class LoanException : System.Exception
{
    public LoanException() { }
    public LoanException(string message) : base(message) { }
    public LoanException(string message, System.Exception inner) : base(message, inner) { }
    protected LoanException(
        System.Runtime.Serialization.SerializationInfo info,
        System.Runtime.Serialization.StreamingContext context) : base(info, context) { }
}

}

