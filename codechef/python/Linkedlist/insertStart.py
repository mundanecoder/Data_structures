class Node :
    def __init__(self,value):
        self.value = value
        self.next = None

class LinkedList :
    def __init__(self):
        self.head = None

    def insertStart(self,value):
        newNode = Node(value)

        newNode.next=self.head

        self.head = newNode

    def get_head_value(self):
        if self.head is None:
            return-1
        else :
            return self.head.value
        
list = LinkedList()

list.insertStart(1);
list.insertStart(2);
list.insertStart(3);

print("list", list.get_head_value())