"use client";

import { useEffect, useRef } from "react";
const imageString =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIMAAABhCAYAAAD1ERLvAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAACxIAAAsSAdLdfvwAACYMSURBVHhe7V0JYBvVmX5zaHTLsiVL8iXb8RFyOSc5IIQkBMKRBFIChUIKaRNa2qV0KWxpy1IKXQotW7ZlWwql0DYBWmBbCOE+QsKRhISczuUzvmVLsg7rnmv/f0YGEhKIbcmxU75kLGnmzcyb9773///73//eULIsky/xJRB0+vNLfIkvyfAlPsGXZPgSH+NfxmYQBIGFZ6XgKwXfdclkwsDzvBaPaTSapE6njzAMw1MUJdE0LcIm4bF/JZx2ZMAKlySJ8Xp7XMFezzhaCkxhJc80Z05gPBF6rZSUYigpxslCRCdKIhBEoBjGkJI5Q0KWDAIvsCJnntjc2i0fprWOXYacoq0aTue12/N7gDSp9G1OS5wWZEgmk/qe7s4pWiY6Sy8eXMQK+6ulWG2xhg/qZcIQiZIIBf8UKI8L3yn8IqrfZdSWuME+SlSSyBRFJNgnyTr4dMQpfWV7XDvrvWjK9rYl17XFbrc3gRQZ/YX3KYxaMoCI59paG+eyfONVOdTehZrEdjctxTUiLRJa0Qb9z6VULfxDAiAp4PfHla9CpYkER2j4jikgnQxaAghBw6dEaYiInEF6CDo5RkqjEe28d6LSmHUlZdVvmM3mwOlAjFFHhlgsZon3dV2hjb9+M+l9dSJDx6AWsKLhLzwLjVWmcAEqW/nEo/AdCAIVRkR8XEqVAjIlwDkMfoVjSBQ8hn+QPHiqmg7pQcMOCc5XJY0Af+E+opn4UxUhknfZX3TWqsdtNnst2B0obkYlRg0ZUBK0Nm7/boF227dJ8I1KjSzSAo3tmIdKVVs+BZWnqgNs2UgLmiSJngSjetLdEyU+n0D8vRIJR1IkIUgyJYIMYShKx0mUxcySvFyOOPK1pDCfI2ZdjLBUTCECAtWG8q2fQMoR9W6irCFRqSzaxy58ixhrfllRWfU+Jh1tGPFkQBL0+joXGqLr72YiL87A9q7YAEqFQN5Bx1MSB58UEWSWRKDiDxwR5UCissfirNnLcDm1BnPuLjjDm5OT05uXm+vX6rQxjYZLYv2i4BAEnkO7Azdvj9eRTMZdyWhgql4jjhViTZN0ZG+x2x7ljNoUoek43JYBEqAagQ2+M5ANCfIhgbwIxYv5iOnydRbHtPvz8x31o6lXMqLJ0NxUN8+h//Be0ff8LI0YZWlZUFUAbIouh5aforTQ2vVky86Y1B4qqXdXn/P2pMlTXysrd79rMpl61SsNHkAQg9/fW+nr6ZxXt+eNpRb64NwJ5RFDrjEO/ENjk4Z/IJ3gLxKEkRjC01rSEy2JBJilT5aNnXVXbm6uJ325EY0RSYZ4PG5Jhg7fqvE9eAsRu4ysDGoYdL5Is/ABrRPEMi/pyUe1FDncWd3uHjfvtdKKMU9XVVW8x3FcMn2ZjAPKiuro6BjT2d6ymE0duZJLvjHbbQtpdaBOBBoJARIDpQYFWZC0JCkaSAe/4ICt7PIbXAWFI151jDgydHW2zrEkXvwDFXxlEk0JiqaWUNKCSKAhr3HJQjZ+JEl76osbLrni+gcm1ox/RqfThYfbmhdFkfX7/Wf0tNfeIHr+77oyR6dFRycU1SEBMQioLCXvMkcCfEkkrL/uV+VVUx+AvMbSlxhxGDFkwMINeRtv1Hrvu5cWO0xoC0BZKi1NpgUiSGby4W5ZqvNP3V8zZ/Evzjxz+j+yKQUGgq6uroqW+p0355NXry2w1OeqpiWqEFWn4WeUzyXd4rJNrsoLvoE+CvXMkYURQQZQC4ZA26ZfW+N//CYlR1mJFgkDfUDs2aFR1u7JJRs+cB05d8nKn4yfMO5Fg8HQlz51xABViN/nqzy8+7V7irkXrnTkoLBKAQ0Y6G2glAADUzKQA55JbdqiFd+omTzlzfSpIwannAzhUCifDr21lup9dDEaZEqLApsA21RKMJBXt3IJU8nXnjpnwYL/sFgsfvWskQtJkujmxroVYs8/73fqt5exbIRogNjYAxKxKyxqSW1rScRU+d3vnDFuwpMjqbdxSskQCPQWMMGX/sYFn54nUTTRyAmgAkcERoBjFvL069aupdfc9q3qsZUvjzZnTigUKmrc88LjBZoXz7fqQyAlBGAKpzi6ZNlAGrsdcSF/zS1Tps18ZKR4L08ZGYLBoJMOrH9WE/zbOYQGmwpsAyQE6tjaxhx5v2fuB4uWLP+W2+3er54x+gDqz3SodutP8+JPfs+e084pUg8kBCNq4DEFUuetiBvLbrmuomrss+lTTilOCRnQkcT3vPk3uue3y2UmSWiRI0QxEo3kg72cQDlX/8/c+efeBZZ3NH3KqAWqjcb6Q5dLnj88Vm4+ZEGvKaoMFopdAinYEq3xm903Li0ucW9Jn3LKMOxkgF4D09ux42dm/50/httTEpMitMQqLt23djhiRVNuumnajKlPjBTRmSk0NzXO57vWriswbS/ipCQQgoHHF6EhaEm7uKDRWHLtUpfLdTCd/JQA5fKwwtd1cI058IvbeIam0N9PoUtR1JEN7xj5gsk33nA6EgFRPqbiHWPZ6iXtoRmtIqX2LhgJe0wp4tS8WdGx/+/PBgKBwnTyU4JhJUNXR9MlpuA9v8bgEkbGUUIwqiALL3zAie6Zt94948wznzodidCPoqLi3ZaKG87rkc5tlWUO1AT2mdCdLZJq61sTDu16aR3aGWrq4cewkcHj6SozBh/8MyUE9SJNE0ZOYdsgm3dZSNK44qkzZ027/3QmQj+KiooadAXXfcUvT/SKDBZ/SjGcWTZOijQb5jce3nuzmnL4MSxkQIOR7tv8G44/aKehPbAyGItERxrbc0iAvmzDiquWfYdlWT6d/LSHq6DwI8G6enWMHxNHzxqOvyLyLd0U3/XnH7W0HJmU3jWsGBYytDfvvc4QXbsErWjsQqLNGoybyY6WGR8suXz59QaDIZJO+i+D0vKqFwP6638Vk6yyhIE3ynAsQ6pd7caWfS88gV5ZNeXwIetkQKPIyTx/B0MlwGLEUUeJJGk9+eebtt7zl151k8lkGvFexWwAVWJJ+eRf+enLthBZi+EY0Nek4TNBKu3bpu3fvf0H0NPDvcOGrJIBH6av+72fU5Et7v4gEBzV27SdliecddUdJe6SnWrKf03o9fqItWjxqojm7GaR5oEI6tCWVddLRdufu62+vn6GmnJ4kFUydHW2npPHP3U1moUoETCm0Be2kyh32StnnzPn8XSyf2nkOxx1Yc3FtySk4rTNREGjkUhNRae55fDWO9Bppe7PPrJ2IzQaufimn7CiV4e6EOhABLjb+s3avrPmn/fDoQw/o8QBnWqMxWLm4Ral2UB5xRkbYvqvPdMfgIvlpWV6iZN55/y2trYJSqJhQNbI4Pd5ztLFXjoX7SIMV6UlDWnsNJLSCVc8UVJSMujxBp/PWxnpeucJsen2FrnxlrbAkZc3HGluWDycLSjTgJ6UQJtr7owxE0IoGVCKYghduatPH/DU/ftwET4r7mh0OYfa1j+rCz28HG4AjJOIKJnIz/+sCX//jocnOBz57emkAwIQwa0P/G6Ttu+9siSr1j0rsqSjL58XHbf8rHJszb2D9VX09vbmtzfvWJOKekrNOY4uhuWSNMMkCcV+MloKV04mU3JXdw9wnJJphhUZRiNoOH1Cw+kSOr2xT683hqF7QCcSMVNPd0fxhJpZb+Tn57emr3BCYIW31r33S0fsl7cSMCIxJEYmHKltK406am6fV1pamnX7Kitk8Hg6J1t8t26hBL8ef+Pw7cGWHPJe06LHbvr+d9YoiQaBlv3PP+pM/XENFDUUlEg0oo5IDEZHU+RIb6EgFty6Ytz4iS+kkw8I3d2ektZ9azeOtW+s0MlxwlM6aKECoTGmUUkB1aM0UGy5Kj+Q5vgbdiiVpyK9D34HeRPZ5fnqL5csu+yHyqEvQE9Pt5v13LdLL+3Pw7A5QqVIkreQw4lvPzJz7vk3ZtsplxXRqpNa19CiD4ggwQNJRJD15NnXhcTlVy6/L51kwMB+t43bdSEO/coECkrWEZ4RFJcu+i9KbF7Wf/iPf2pubq5JnzIgOJ2uNveklRd7+EUHBEoDWhtnZqkRzziOgK5zjIKmSQqO4SQagbAyD1sKcpMkNAbqKlsCtriyry8gE6s1rzt9iy+Ew+Fsbe2b86xSLfCcSClOkyAJ/7tLwmGwvLOMjJMhmUyYuNjrS/rDdyQgc7fPRGbNX/VUYWFBY3r3gCHwvF6MHXHKUDkYJq9UELQTNWQeyAEVNamsxVa7bd1fQqFQnnrWwACEqMstu3ZZTDOvDVs3LeM9oBcEN8I7yhT6SRQLSN0wXDe9HQtM1+7VygajpSW966RgLZrxu6hsF3AGF96DkQVSbD5c2HqkaXE6SdaQcTL4vF2zpejOYigNdYfMkc1bZX7i1MlD60qCjCQyznjEQuoH7JI1yjcsPD2JkOnu3ZN3b3/nzsEaXfn5jkbe+vVVIaEijtPwcNwAJ+nQyqAaBuki8TAHx25HA/cEQrq4w5l/WN1zcigtLa+Na+Z/iHNCkIIIRx5PBXsOfj3bRnJGL44VYNZ0rmDlONM/0Y0X9ETnWrC1rKx0m5pqcEAqKBc8BkrQKWwyja2YJjZDmCpg1t94oLb20nSSAcNVWPJ2xHzDD6OiXVCDWvv/QRWfJMWwMml9sddisQzIWEa7IKWd9RBPGeEHUopSpvmlet6dHYlEHGqq7CCjZOD5lI6Nb1qIdgIaeCgdWjwMqayZ8RTDgIIfAnheAPms+DCPBup16LaCAQ82BN6VJUW5Hq6v5ck/tLS0TEynGhCwQsoqJz3sZVf/JinmySKdgvuwUDfoLzm5xxBlLRGZvBaz2QTdxYGhsLjyJaKb3IlEULqZoKoqC2Pm+rq6RekkWUFGyeDzemaK4R1jlA6KQgiKfLgnmSwuKX5HTZF5iPgEYN0zQAY0+BQDD4y6cQWHnOHuXfemUilldZaBAslbfsbZd4R1q5/lZR3IPHwoFNsoGr5YPAjQ0/F0h+OD6QHodLqIaJr7CobZI1Dh5Vr7SG9X0/LBqr+TQUbJwAjdZzNyH4PiGgtMJAZCmebU2e22zEwaUYf2jgIWNZJOcXdDZSleDZoiehCtBfIzFzfW7f3uYAtQq9Um7GXzVwvGZR8pNYL3OOGVUDGC8FLqngZDmiVV46cMyjeABIrLxW9KyoRiXB+CgKpIkLb6jXP59NJD2UBGyZCj7Z0FuYf/2A+nSSzFkeIxEz/I3PI3J25knz6C0/B4miEGnY9hfI/+vLXlyAXpQwMG2CrArZSk9Ciwu3dCv4wqCSlgC6Zt64zJoiQNqCfxaRjM+e/KXFkAr6ds0LRKXHFTIpGwpZNkHBkjQzKZ1KaC7878uAWBdDjclCTu8jGvpZMMCTS0drj2Cdvlp4HVhX4ATOy2tOv9TX/7XSgUHHB8IXpSva0bH9D3PT8DevxwXWipSpF9lhCKcQnHFDMTbtzULkrjxp+xSz06cJhM5h42d+YB9VmQ4ISUOBP6rq7OM5QEWUDGyJCIx610fJ9LnSOJ2adIXTMRc6zWWjXF0AA6HNmQ/vX5UGdDY4sSlV5GhXV7ReO+15+AVgUm+skj4G1alRf/ww0MCAf0euLCICdmo0oHxS8B9w/H82Mms6lLPTZwYORXIFH4Ea4WAy1LuXauSaSC/m6QvtlBxsjQ2towhe3vi6cva7RWd+TlZWZtAiiP41piimiGT/QUIvA7SgUcIcUmKkMvQEsHiJP884IdWzfeqSQ6CXi6OsYZA7/9BU3FaZzviQRXFgUBqIRI31cR4QAUB0pu4C/ck5fzfA6HY1BjMP2IpqwfordVTofV6zUSEZOhkvThjCNjZKDEvjOwb81KLOhWIAR09/S5ZR1gL8TTSYYIpbQ/AzQcsReh6mx1GjySBu0GJRQffRBQmXnGADH1rb3l8KGDc5UTPweJRNxsFl//PZWos6MxjF5U1ROJ9+inpFrxuBYU7kM7Qb03VJ7IkaqamR8OpifxaYDd0ExR6rRChXRMhAS6GqZnq0eRMTIEvHXjUSqoT08RQdKSgpLKg9meI4nBtepKbNhqoeVQqqv4aEACIGh1iZ/tPrjuL11dXaXpA58BLg0Q7nz1UeL723ycDa5KuqOB108m4RnhsiIQjgHiK/eAI9gQ4kkdaW71diiJhwCz2dokEz06WJTfaDcIYtCSLU9kxi46rsplR1GNnMX2EEuxpDeYiAy1dXwhZB0RoZTwLpEofqpjFscDRfGkxr1/zKZX/vwPv7/Xld59FNqbd95kDj9ylQbjEaGSZWX+59FAxfDiZibV0ju9Wwb10T+KiXRAQnR0i2TK9BkfKj+HAoqkKI0NjBWUPFhZFDFwKQMY67p0iowiY2SIhVpBl6WNKPgbS0L7YTmfejQzUAv7aKjDzCATZD353yd6JU8w77hCFMUsqgsdqI05ldunbdn8xr3HittDB3YvtkYfugdHKCUGtBtU8vGI1ZvIISTv0hdcNbfOS2gXtIoo/EBdKJHfcA9PryyYLZbmdPJBQ6fTR2ljdUf/GAXmJZXw5oIhbFZ2ZBgZI0NfoMWlGnGqQYXe4/Ix5YeUg1kEimzU5yJUnL1qUTNx3fynlGTGiWtwJK3L0aZQKhY/U8RhiRAXeWXlvr17r01fhni9PaXF7D//qJG7jIreByOwX93gdZBKuCVFC3nqFXP3gsVLf5Jns9eFuMu+HU6WAvXxqXGkkyU9vVSqpKS4Tjl5CIAeRUqmc8IK0QB4h1jEpxfQvZkFZIwMYOZyin8BvmLBSEAGnheyPotarWwU1YRUV4+tLamc/Z2wYfVaxYaAnUgA1fDDR0U1hkUqk/HlXtZ3+Ln7fD5fKUqIaPdbv2Ri20rwqGonIKmBQJAWZ35hUUmyljz7Cp2cd/G31hQXF9VjyrLyqtf8mm/cFxfskBhICfsEuswPFTnkJYZQxaaSvISOV5QKaMjig8gj3WaQZAGyqlJBuSz8isVAiWcMWBJqVR0LZS+0yGg8qsX+eW7x3Ft47YWNeHMGWZLW6Z8GRZJkevn+Qn/H/tsD/vYrXdIzy/u7p58GkqF/ZdiNOzmSd8Y1D5w5c8aG9GGCK69UjZ95r59Z9dekkCOLlIaYbeXbdDpdIp1kSKCRh1Ce/SSGDGFBZAUZI4OorMOrkgBHEllGInl5eVnzox8FsBvw3o11zcX402Qy94Z0i38akXJFAQxADF37LBii0cSII/XAtzTtNz0pyxGNKuqPBgbOMGCUNncZSIBZ+vSlly352bFGMcdxqeLquTd3Ssveisc4QutMWzJhOIPEojmWwvg3/AWEgE1ms/b6g4yRQaYNIBb7Az+wgDCusLtM+ZEBKI3zBFAdP0mSiCcxAwoKisqfC+tu+Iss6aFlp3ceBbgc9C4MLA9tuY9RbI/jSAaUduFYDtnaMGv78iu+esI5objomKPi4pVt8cv2JyEr6d1DgiAIGlnq+2RWNjynwWiNMQyuMZh5ZIwMtoLJzVhbitUOYlnHaUln65GMectEEWzC440Swf1QjGN9f7rOcV5GXtGM2/3i3MPqaGY/8DJqxaOzCvUwehjRCMV96lJCuGEPgSa8ZCB/fd4cvGD5NWuMRmNQucQJYLPZPNVnLjn3sq9cui69a0iAXoNBjjU7UT4hoTG/ekN+AIgXTifJKDJGBlprb1cKGgoWDTatliflZa6MrTUgSdBqjxPcgjRQDUQG9etRx61Wq1e0Lft2RChL4GsHoOohAfoO8Gi/qFGiG5VvSGT1lQL4HVeT4ciL75ljS1f98DowGPcoib4AuCKdyWTKSGXJssSJKa9ShphD3GJxNo5D67gv08gYGbr88gFlmX7IsRJkQsXh4qm8THnLVB2MHoXjQz3wWbKUlVdsao5e+khSMoHER4mAq9BjZX82WyKFYfEi5BsNTppsrdXJ9qpr7q8eW/2xwTicSCTiBRQl4MCE8hu9nUlijGbLkZcxMmj1+bWS0sXD1keB9SCRgLehKqOuU+zwfw4Met1n9DkW3PipC+7qIRft4SEnavQQqoDP2gci2mVACJz91QoN8khgwaYFCxf86lSt1RgNd48nYoxF6Yf/BIkjhWU1O0c8GRzOkv0SGmtKttEcE4mcbCmMxWLWdJIhg6KOEwOZBrYdnVF/3CAas9kc5OznX98bn+IH2Qt70Cr/7KMzoB/QKRlM6sn6Le5Dl1195bUgkjM00DZw6Bj/DFwoFfOL1Z/kNSQUEbK2hEHGyGDNzeuQOHdI0cdQ0NgN0sn1+cFAoFpNMTRga6D7lftxgLfV6/UndPSUlpbtCelW/CgqWRR7QCGE0sDwTJTEWOiMMsD26taSzhXX3Xyd3W4f8mDTYIGBNWaud7zqRkcySMQXYoi7tGJ3OknGkTEyoFHD5czczYBsUEQwFHRVqZm0tTSdl06SAZxYMuABrZb73KWAJk6e+Vgvt+qvFFQ4yi4WsolD3ergFhQFFPz6zVp+6oJvrikrKx36QNMQkEqlDFRs5wS0YVDtEjB8D9UnJJplO9UUmUfGyIAtt08u+xBrRenKQSHr2QgJe+vnZ2v8vR9IBNz0Bv3ninTMo7P0nFuDhhXbMUYSF+jExcYksEsFWUs2bTcQfdG1v6mZXPNy+pRThkhfsJqOH3SpL18DpQs1dcRjjrjdJRmJHDseMkYGhMAUvC3JuBQRPgCYanSMyJHdNfF43KIkyBLUu0HbYTVfuEgYdP28rP2iqxqCF+4OxgqInMoh4YidPLFeJ3g1yx+6ZNnFd6STnlKIiY6FRIqyKBXw2dDfUVRx9g5QhZ/r6xgKMkoGs8W+U9RV+rBHr5qREhlTFM5rb2+fk06SVUDLPymr327Pb6qevmq+3/Dva2pT3374YHzNf12y8oFzrrnu6u+Dqjnl77AQBEGTQ+24QpF4yiPJxOs3kopx01/IZs8mo2QwGo0+wXTeDlXHqd2hotwo7e9svDbbqgJBM8xJF5TJZApNmjz1sVlnL/zOgkXn3TFmTPnWkbLcf6/fO0n0vzodv6veVZps2cOLxW53Vt9RkVEyYGEKbNVLshIhhNY5RTR0kvjbNlwYDAYL1FTZA9wfbzrqkQjsvZYhMRrdCehm48Ge4SxT99nttoZ0kqwgo2RAMFr7iwLrjPVrcowamljqsbU2N1yuphgC0rOwjwcUqRRND2k+50hANBo1W4T1X+/3rON4SYePI0XVs57L9ru4M06GnJyc9pRpyfuquxd6FSDm8i1x0rh3/fdwUS411cCBagZk+AnJgAeYESLmh4K2xm03ckKTDZ132NXFIJ0tuzTx8orKF9NJsobMSwaGEQXt5MfVdRPS3jMqQcY6DlV+8N771yuJBgn5OJKh3w+VbkfqxyhFX1+f1anZfKMSg6nsoUicNxLOdvZ7Lpcz668fyDgZEJZc50tx4/l1OEKBOg8ngYxxxUjb/pdvi0Qig+9mKs3laCij2mibYsADDo6MYng7aldrEttLUQaqa0lRZMt+Rph+1nn/faI4ikwiK2TAQI+gNGetJOvUcXiJJjITJ7MndLg/3LpldTrZgIBqQqZwqOlo4LsbsAXhQpopPp6VQNHhgM/rdTuEZ25nSQrsRoyukklKNhBfcsZHYyrGZG1Jg08jK2RA5Dmrnoixs9skGlc+QW0vkVJblEr0vP19v98/qJdsqF3WYwDX7XfZJuLZm66ebcSDB/6NEg7aUMLhk4oMT97fLcpjJ89/cLje35k1MuTm5nb4qQWPCqIV5TjUmQ66fkkyraypZNe2TT8eqN8B4wwprjSQ/vkxlAglMFZTkokkeEPWvHPZRGdH+/i81NPfwspQjR6JRPhcsrdtXN2kmokvKbuGAVkjA6LAPeHhGLWgXiJaZUAI1zfIMYRInvjmN5qbmmamk50UQPVEg/zELerKbtByIOcYsobzFDDK6f3tSaK35I26hclxOh8n7PpPim+0qKvYwdNRNNm4jeMXL736P+C5h+31C1klA4aARQzn/SxGckWclEKUHoZEzihu1Xsa3vhv6GqedFicEtBhmvErP18VQWJpRC1hwSBBm3FbQw5pis3fdMHihY+lk48adLQdusoQfvxyfAUJvq8Kh6v9ERuJaOa9NHHShGEdMGPuuuuu9NfsIMdqO9Dt48Yb5V0TcPk81fDnSY62q+SI32W35btfO1k3sDU3ry1KJu7cXRuZWd/Rbdm+j6U37S7tySm/+uErvrr8BlyyP510VCDQ651uCT+wlkl2mnHpIZzyL4AUfer1XN+Kld9bhi7zdNJhQVaWCz4WrS0tE+TOB9916A/kYlCqAD0AGlp1dyhHoMruWVVaVjWgaOJkMqn3+Xxj4vGEweV0NpjMps/YEiMd0WjEJnU/spkNvzYeJwBJTEIJt9u800gE+zdvvmTZJb9NJx02ZFVN9MNdWro/pP/a92KCVcJwM5yUgiuqOK0BVvY8/mB7W+vsdNKTAoaiFRUV7a+srNg+GomgvOQ1+O5v2fBb4xU/mbJWlIZ0Bw2kPb5w4wUXXfBwOumwYljIgKiZMnNdD7vyaew7w9MrZYC636HbYw/W/e6Frq7OaWrK0xsYztbb8cGdmp6HrlbmcqJkhgYSS+WQZza62pZeceU3NZovjsvIBoaNDIiSygXf81OX7pBldAeA8ad0LpOkPK/WEah/7B/1dXWnNSFAImiaD719lyl83+0UE6Mwjhz9I7jizbNv0NHl1/5gtcPhGPJU/sFiWMkABlGvxb3sq730/AZcy0CJoIZuFAsGZal5W2lf42Mvtbe1TUknP62Ag3RH9j33SAH/4I8ZSWQoUQ/PjyMrDFm/WS9NnX/LPaD23kgnPyUYVjIgbDZbE51/9VdC9Lkt6u2hQKCNICGqCve5+K5HX25qqDt/OIJhhguBQG9BrOuVdcVk7fU0FQPtqCEMlQRDWiabdhokg3vVQzNmTvu10n0+hRiW3sTx0NzUcBbtfeRFl2Z/HvavlclvFC5xoCXeVGVfULvyBxNqpv9ppEQfDRb4GiVd8Ml/sn0vT5ThUdCtpIYFSmTr/lwxZlz5m/MvWvzj4XI5fx5OGRkQXZ1tF6Za/7DOod1hQxkhMPiycFyxLUUiYhHv477xkLty9k9Hm/8AgZKt29O62BJ9/PdUZFs5xoOi5xQbvyRzZHttjqgp/e5/zZoz+x6WZUdEUM4pJQOisaHuHMnzxHOF5l0OFhffAeUgYsASWNgy0RJP6vxdWuel/1ZU7B4xMYpfhHA4bEsG9/xIH/zNzToxiNMzlHmSitEs6cg7O6ypRO6yu5df/pVfjKRnOuVkQNTXHZ4b7fz7kxXWnW6WRCFXPGFBXeDSetjziAuOeNDwtXU5zpq77Xac7T0ygfNKmxv2XV7IvvZzEt5YjQsAYfcRX8CCo6u8ZCTPbzZFiyZef9v8Bec+mu1lEQeKEUEGRFdnZ0X9zqfX1Tjfn63X9IFQxUm86L6WCS0xRACjqyc+uSemv+TuirFT/4oxE+lTTzlwsKnb0zE50v7c/U79e/MZEmHwrXoynVTyjoayP24iL2yyd1541e1fKy8v26SeObIwYsiAiMViptamPXfqQo/c5DR268CKUHoa6jI8aj55WU/CzMKGMDXnYWdR5VN5ebaMLEc8GAiCgCSYpklt+0999P8Ws5JXg6OoOBiH+VbWiASpUHvEQPZ0zH5/6YprVrlcLmVhsJGIEUUGBOSHamyoX5jq2fC7Iv2msToqBjQA+wHfBgPSAq1xZUEN0SSHyASvj8x7tMA9ba3NZm8crlD5RCJh6mirW2RMvXOLWfxgJi31arGPgCUJBQpEoJWlCJO8iby0yRS1Vlz1+0UXLLh7OIejB4MRR4Z+BINBh6/z0E8pz6PfdOV2allQF9DYwLhEv4SghtIBOdAwE6jCuGg476OgPHatweTaaLPbWjlOm7GuGhIUnUYdbY1zqETdFS79RxfR0b2FDEnROD8EyYqzuJXVYyBfPNGTvQdpuTO5aNOshUtuK3GXfHSqfQgngxFLBgRWwoH9tYt6mt6+v9yyZYrTGkCTEv4BIWgeJAQ+gAbSqelx2b2UbBUkzRmd/mhRrSa35lVWm/ehNdd2RKPRRHDeAb5u6EQVg/cD0a/BgaREPJ6XTPRVxsKNczTJ2vk2ru5MKtFioegUpQTtY1cRejzoM1DzhCqBIq1dBvLWHqeneuryX89feO5vR4L/4GQxosnQD5xYsm/vrqtTve/f7DbuHO+0hMEmQ8++6rxR3j+JBMFuKWxqVdPQn8cvOonSlAV4bWGI5oq8ApUT6O4OxfVmh5fV6CMSnzCkUqEcMdVncjmsHEuFbVKywUkne3II32kheG24Jr5IFdUTriuJL51E5xhFxYEHSEYNae/hyIYthvCE2St/P3nalN87nY42zMVowqggQz/w5WP79+1dEfFsvTGP23Nmsa2b4/BVyFD7KC0wFhIrTJ3ah3OSoBbh7ycf0IrxE9kClasEmSGDAMqc3U+SKvsVgtE4vIx2CnQS4TyRBlUABKElliQEA9nbTMt7Glxd+aXnPn/eBfMfyM/Pb8bTRyNGFRn6gcPATY1NZwW9R1bGOl9b4rK0FxTmxwhLR5W6pdCLqehwrFoU4yjW1ef89JuN4OHxL2yYBr+q9if2AtTlcxBIMvwLNgrs50Udae6myAd76YSt+KJ3qibOeKqicswG8yiMqzgWo5IM/UAdHw6HrYcPHpzr9zQs4YSGxTp+X8m4MQyt4fC91KrTB93b2D1F+YF1/8kTq9/U5XywMNTXISovT4F9+PY4WdaRSJIjuw8nZF+0xK81T6iNpAzvzlsw9+9lZaWHRprjaCgY1WQ4FtDl03s8ninenu6ZfaGuM1N9dRMjnr1jjJqYqcDJUDkWDdGyKaKF+qPQ5kgTQxKhBwBbkueIPyyRDk9KDkb1MZF2+S32iQfznKU7SsvKNhYWFWzHd06O9sGzE+G0IsOxQPdwX19fbnt7x8SO9nZ3R3uHs68vaKLBCMD3nyk2ATy+BBvLcrxOb4gXFhV7CgoKGgsKXc1Wq9WPvovR0C3MBE5rMnyJgYCQ/weP5kli76rAvgAAAABJRU5ErkJggg==";
export default function Home() {
  const canvasRef = useRef();

  const handleCanvasGraphics = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const base_image = new Image();
    base_image.src = imageString;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class Particle {
      constructor(effect, x, y, colour) {
        this.effect = effect;
        this.x = Math.random() * this.effect.canvasWidth;
        this.y = 0; //change this to alter the position of entering animation
        this.color = colour;
        this.originX = x;
        this.originY = y;
        this.size = this.effect.gap;
        this.dx = 0;
        this.dy = 0;
        this.vx = 0; //horizontal speed
        this.vy = 0; //vertical speed
        this.force = 0;
        this.angle = 0;
        this.distance = 0;
        this.friction = Math.random() * 0.6 + 0.15;
        this.ease = Math.random() * 0.1 + 0.005;
      }
      draw() {
        this.effect.context.fillStyle = this.color;
        this.effect.context.fillRect(this.x, this.y, this.size, this.size);
      }
      update() {
        this.dx = this.effect.mouse.x - this.x;
        this.dy = this.effect.mouse.y - this.y;
        this.distance = this.dx * this.dx + this.dy * this.dy;
        this.force = -this.effect.mouse.radius / this.distance;

        if (this.distance < this.effect.mouse.radius) {
          this.angle = Math.atan2(this.dy, this.dx);
          this.vx += this.force * Math.cos(this.angle);
          this.vy += this.force * Math.sin(this.angle);
        }
        this.x +=
          (this.vx *= this.friction) + (this.originX - this.x) * this.ease;
        this.y +=
          (this.vy *= this.friction) + (this.originY - this.y) * this.ease;
      }
    }
    class Effect {
      constructor(context, canvasWidth, canvasHeight, isImage) {
        this.context = context;
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        this.isImage = isImage;
        this.textX = canvasWidth / 2;
        this.textY = canvasHeight / 2;
        this.fontSize = 200;
        this.lineHeight = this.fontSize * 0.8;
        this.maxTextWidth = this.canvasWidth * 0.8;

        //particle text
        this.particles = [];
        this.gap = this.isImage ? 4 : 3;
        this.mouse = {
          radius: 20000,
          x: 0,
          y: 0,
        };
        window.addEventListener("mousemove", (e) => {
          (this.mouse.x = e.x), (this.mouse.y = e.y);
        });
      }
      wrapText(text) {
        if (this.isImage) {
          base_image.onload = () => {
            this.context.clearRect(0, 0, this.canvasWidth, this.canvasHeight);
            this.context.drawImage(
              base_image,
              0,
              0,
              this.canvasWidth,
              this.canvasHeight
            );
            this.convetToParticles();
          };
        } else {
          this.context.fillStyle = "blue";
          this.context.stokeStyle = "orangered";
          this.context.font = `${this.fontSize}px Arial`;
          this.context.textAlign = "center";
          this.context.textBaseline = "middle";
          this.context.lineWidth = 3;

          //break text into individual lines
          let linesArray = [];
          let words = text.split(" ");
          let lineCounter = 0;
          let line = "";
          for (let i = 0; i < words.length; i++) {
            let testLine = line + words[i] + " ";
            if (this.context.measureText(testLine).width > this.maxTextWidth) {
              line = words[i] + " ";
              lineCounter++;
            } else {
              line = testLine;
            }
            linesArray[lineCounter] = line;
          }
          let textHeight = this.lineHeight * lineCounter;
          this.textY = this.canvasHeight / 2 - textHeight / 2;
          linesArray.forEach((el, index) => {
            this.context.fillText(
              el,
              this.textX,
              this.textY + index * this.lineHeight
            );
          });
          this.convetToParticles();
        }
      }
      convetToParticles() {
        this.particles = [];
        //this function scans the canvas to extract the image data
        const pixels = this.context.getImageData(
          0,
          0,
          this.canvasWidth,
          this.canvasHeight
        ).data;
        this.context.clearRect(0, 0, this.canvasWidth, this.canvasHeight);
        for (let y = 0; y < this.canvasHeight; y += this.gap) {
          for (let x = 0; x < this.canvasWidth; x += this.gap) {
            const index = (y * this.canvasWidth + x) * 4;
            const alpha = pixels[index + 3];
            if (alpha > 0) {
              const red = pixels[index];
              const green = pixels[index + 1];
              const blue = pixels[index + 2];
              const colour = `rgb(${red},${green},${blue})`;
              this.particles.push(new Particle(this, x, y, colour));
            }
          }
        }
      }
      render() {
        this.particles.forEach((particle) => {
          particle.update();
          particle.draw();
        });
      }
    }

    const effect = new Effect(ctx, canvas.width, canvas.height, true);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    effect.wrapText("MindWalks");
    effect.render();
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      effect.render();
      requestAnimationFrame(animate);
    }
    animate();
  };

  useEffect(() => {
    handleCanvasGraphics();
  }, [canvasRef]);
  return (
    <main className="w-full flex min-h-screen flex-col items-center justify-between p-24">
      <canvas className="w-full h-full" ref={canvasRef} id="canvas_id" />
    </main>
  );
}
