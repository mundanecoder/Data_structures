#include <iostream>
using namespace std;

class Node
{
public:
    int value;
    Node *next;

    Node(int value) : value(value), next(nullptr) {}
};

class LinkedList
{
public:
    Node *head;

    void insertFront(int value)
    {
        Node *newNode = new Node(value);

        newNode->next = head;

        head = newNode;
    }

    int getHeadValue()
    {
        if (head == NULL)
        {
            return -1;
        }
        else
        {
            return head->value;
        }
    }
};

int main()
{
    LinkedList *list = new LinkedList;
    list->insertFront(1);
    list->insertFront(2);
    list->insertFront(3);

    cout << "The value at the head of the linked list is " << list->getHeadValue();
}