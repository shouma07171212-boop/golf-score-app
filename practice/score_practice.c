#include <stdio.h>

int main(void)
{
    int scores[18] = {
        4, 4, 4, 4, 4, 4, 4, 4, 4,
        4, 4, 4, 4, 4, 4, 4, 4, 4
    };

    int out = 0;
    int in = 0;

    for (int i = 0; i < 9; i++) {
        out = out + scores[i];
    }

    for (int i = 9; i < 18; i++) {
        in = in + scores[i];
    }

    int total = out + in;

    printf("OUT: %d\n", out);
    printf("IN: %d\n", in);
    printf("TOTAL: %d\n", total);

    return 0;
}