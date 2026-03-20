import {BaseContract} from "../src/BaseContract";

test ("check all fields saved correctly", async () => {
    const baseContract1 = new BaseContract("111", "User Test");
    expect(baseContract1.contractId).toBe("111");
    expect(baseContract1.clientName).toBe("User Test");
    expect(baseContract1.isActive).toBe(false);
});

