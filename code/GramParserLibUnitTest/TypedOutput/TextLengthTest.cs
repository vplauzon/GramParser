using System;
using System.Collections.Generic;
using System.Collections.Immutable;
using System.Linq;
using System.Text;

namespace GramParserLibUnitTest.TypedOutput
{
    [TestClass]
    public class TextLengthTest : TypedOutputBaseTest
    {
        #region Inner Types
        private record TextSubset(int Start, int Length);
        #endregion

        [TestMethod]
        public void StartLength()
        {
            var output = TestTypedOutput<TextSubset>("TextStartIndex.txt", "aaabcbcbc345");

            Assert.IsNotNull(output, "Output");
            Assert.AreEqual(3, output.Start, "Start");
            Assert.AreEqual(6, output.Length, "Length");
        }
    }
}